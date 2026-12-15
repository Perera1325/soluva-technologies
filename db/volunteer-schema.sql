-- SOLUVA Make a Better World: database design (PostgreSQL, written for Supabase).
-- NOT applied anywhere yet. Review with a lawyer and a security reviewer before use.
-- Principles: no card data, no secrets in the browser, private by default, nothing public until approved.

create extension if not exists pgcrypto;

create type program_id as enum ('tree', 'meal', 'hope');
create type moderation_status as enum ('pending', 'approved', 'rejected', 'withdrawn');
create type payment_status as enum ('intent', 'pending', 'verified', 'failed', 'refunded');
create type admin_role as enum ('admin', 'moderator', 'finance', 'reporter');

-- Donors: only what we need. No card or bank details are ever stored here.
create table donors (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) <= 100),
  email text not null check (char_length(email) <= 160),
  country text not null check (char_length(country) <= 80),
  contact text check (char_length(contact) <= 120),
  created_at timestamptz not null default now(),
  delete_after timestamptz not null default (now() + interval '24 months') -- retention, see plan
);

create table programs (
  id program_id primary key,
  title text not null,
  status text not null default 'planned' check (status in ('planned', 'active', 'completed', 'paused')),
  description text not null
);

-- A donation records the amount in the currency the donor chose. No exchange rate is ever invented.
create table donations (
  id uuid primary key default gen_random_uuid(),
  donor_id uuid not null references donors(id) on delete cascade,
  program program_id not null references programs(id),
  amount numeric(12,2) not null check (amount >= 1),
  currency char(3) not null,
  frequency text not null check (frequency in ('one-time', 'monthly')),
  status payment_status not null default 'intent',
  provider text,               -- e.g. 'stripe'
  provider_reference text,     -- the provider's id for the payment; never card data
  verified_by uuid,            -- admin_users.id
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table memorial_tributes (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,               -- e.g. SLV-T-0001
  donation_id uuid references donations(id) on delete set null,
  memorial_name text not null check (char_length(memorial_name) <= 120),
  relationship text not null,
  born date,
  passed date check (passed is null or born is null or passed >= born),
  dedication text not null check (char_length(dedication) <= 500),
  photo_path text,                              -- private storage bucket; copied to public only on approval
  is_public boolean not null default false,     -- donor's choice: public or private tribute
  show_donor_name boolean not null default false,
  status moderation_status not null default 'pending',
  reviewed_by uuid,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table consent_records (
  id uuid primary key default gen_random_uuid(),
  donor_id uuid references donors(id) on delete cascade,
  tribute_id uuid references memorial_tributes(id) on delete cascade,
  kind text not null check (kind in ('privacy', 'display_text', 'display_photo', 'photo_rights', 'contact')),
  given boolean not null,
  policy_version text not null,
  recorded_at timestamptz not null default now()
);

create table volunteers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text not null,
  country text not null,
  created_at timestamptz not null default now(),
  delete_after timestamptz not null default (now() + interval '24 months')
);

create table volunteer_applications (
  id uuid primary key default gen_random_uuid(),
  volunteer_id uuid not null references volunteers(id) on delete cascade,
  skills text not null,
  interests text[] not null,
  availability text not null,
  message text,
  status moderation_status not null default 'pending',
  reviewed_by uuid,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- Verified work records. These, and only these, feed the public impact page.
create table planting_records (
  id uuid primary key default gen_random_uuid(),
  tribute_id uuid references memorial_tributes(id),
  planted_on date not null,
  location text not null,
  species text not null,
  photo_path text not null,                    -- verification photograph
  verified_by uuid not null,
  verified_at timestamptz not null default now()
);

create table meal_distribution_records (
  id uuid primary key default gen_random_uuid(),
  distributed_on date not null,
  meals integer not null check (meals > 0),
  children_supported integer check (children_supported >= 0),
  partner_permission_ref text not null,        -- written permission reference; required before any hospital activity
  verified_by uuid not null,
  verified_at timestamptz not null default now()
);

create table impact_reports (
  id uuid primary key default gen_random_uuid(),
  month text not null check (month ~ '^\d{4}-\d{2}$'),
  title text not null,
  file_path text not null,
  published boolean not null default false,
  published_by uuid,
  created_at timestamptz not null default now()
);

create table admin_users (
  id uuid primary key references auth.users(id) on delete cascade,
  role admin_role not null,
  created_at timestamptz not null default now()
);

-- Row level security: deny by default.
alter table donors enable row level security;
alter table programs enable row level security;
alter table donations enable row level security;
alter table memorial_tributes enable row level security;
alter table consent_records enable row level security;
alter table volunteers enable row level security;
alter table volunteer_applications enable row level security;
alter table planting_records enable row level security;
alter table meal_distribution_records enable row level security;
alter table impact_reports enable row level security;
alter table admin_users enable row level security;

create or replace function has_role(r admin_role[]) returns boolean
language sql stable security definer set search_path = public as
$$ select exists (select 1 from admin_users where id = auth.uid() and role = any(r)) $$;

-- Public (anonymous) can read only: programs, approved public tributes (safe columns via a view), published reports.
create policy "programs are public" on programs for select using (true);
create policy "published reports are public" on impact_reports for select using (published);

create view public_tributes as
  select reference, memorial_name, dedication,
         case when status = 'approved' and is_public then photo_path end as photo_path,
         case when show_donor_name then (select full_name from donors d join donations n on n.donor_id = d.id where n.id = donation_id) end as donor_name
  from memorial_tributes
  where status = 'approved' and is_public;   -- never exposes amounts, emails or private tributes

-- Public impact figures come only from verified rows.
create view public_impact as
  select (select coalesce(sum(1), 0) from planting_records) as trees_planted,
         (select coalesce(sum(meals), 0) from meal_distribution_records) as meals_provided,
         (select coalesce(sum(children_supported), 0) from meal_distribution_records) as children_supported;

-- Staff access by role. Anonymous users have no direct access to personal data.
create policy "moderators read tributes" on memorial_tributes for all using (has_role(array['admin','moderator']::admin_role[]));
create policy "moderators manage volunteers" on volunteer_applications for all using (has_role(array['admin','moderator']::admin_role[]));
create policy "moderators read volunteers" on volunteers for select using (has_role(array['admin','moderator']::admin_role[]));
create policy "finance verifies donations" on donations for all using (has_role(array['admin','finance']::admin_role[]));
create policy "finance reads donors" on donors for select using (has_role(array['admin','finance','moderator']::admin_role[]));
create policy "reporters manage records" on planting_records for all using (has_role(array['admin','reporter']::admin_role[]));
create policy "reporters manage meals" on meal_distribution_records for all using (has_role(array['admin','reporter']::admin_role[]));
create policy "reporters manage reports" on impact_reports for all using (has_role(array['admin','reporter']::admin_role[]));
create policy "consent readable by staff" on consent_records for select using (has_role(array['admin','moderator','finance']::admin_role[]));
create policy "admins manage admins" on admin_users for all using (has_role(array['admin']::admin_role[]));

-- Public writes (submitting forms) go only through the server-side API, which validates input,
-- uses the service role key (kept on the server), and always inserts with status 'pending'.

-- Retention: remove expired personal data. Run daily (pg_cron or a scheduled function).
create or replace function purge_expired() returns void language sql security definer set search_path = public as
$$
  delete from donors where delete_after < now()
    and not exists (select 1 from donations x where x.donor_id = donors.id and x.status = 'verified');
  delete from volunteers where delete_after < now();
$$;
-- Verified financial records are kept as the law requires. Confirm periods with an accountant.
