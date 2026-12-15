# SOLUVA: Make a Better World. Platform plan

What is built now, what is not, and what must happen before real money or public tributes.

## 1. What works today (static website on Netlify)

| Area | Status |
| --- | --- |
| `/volunteer`, `/programs`, `/remember`, `/tributes`, `/tributes/view`, `/impact`, `/join` | Built, responsive, accessible |
| Contribution intent form | Works. Sends the intention to Netlify Forms. **Takes no payment.** |
| Tribute submission form | Works. Sends the tribute (and optional photo, JPG/PNG/WebP up to 4 MB) to Netlify Forms with status "pending review". Consent checkboxes are enforced. |
| Volunteer application form | Works. Sends to Netlify Forms with status "pending review". |
| Tribute wall | Built (search, program filter, pagination, detail page). Shows only entries in `src/data/tributes.ts`. It is empty, so it says "Our journey is just beginning." |
| Impact page | Built. Reads only `src/data/impact.ts`. Empty, so it says "Our journey is just beginning." and "Not yet verified". |

**Nothing is published automatically.** Submissions sit in the Netlify dashboard (Forms) until a person adds an approved entry to the data files and redeploys.

**Not built:** payment, an admin dashboard, a database, login. These need a server and must not be faked.

## 2. Moderation today (manual, safe)

1. Open Netlify, Forms, `memorial-submission`.
2. Check the dedication, photograph and consents. Reject anything inappropriate.
3. For an approved public tribute with display consent, add an entry to `src/data/tributes.ts` (reference ID, name, message, program, `verifiedOn`, optional photo and donor name) and put the photo in `public/tributes/`.
4. Add `verifiedOn` only after the contribution is verified in the bank or provider records.
5. Never add private tributes, amounts, or anything invented.

Impact figures follow the same rule in `src/data/impact.ts`: add a record only after a planting, meal distribution or verified contribution actually happened.

## 3. Target architecture (when ready)

- **Frontend:** this Next.js site (unchanged look and feel).
- **API:** serverless functions (Netlify Functions) that validate input with a schema, apply rate limits and a honeypot, and write to the database with the service role key. The key lives only in server environment variables.
- **Database:** Postgres (Supabase). Schema and row level security are in `db/volunteer-schema.sql`.
- **Storage:** a private bucket for submitted photographs. A photograph is copied to a public bucket only when a moderator approves a public tribute with photo consent.
- **Admin:** a separate, login-protected area (Supabase Auth, MFA on). Roles: `admin`, `moderator`, `finance`, `reporter`. No admin route exists on the public site today (checked: `/admin` and `/volunteer/admin` return 404).
- **Payments:** hosted checkout from a provider that supports the donor's country (for example Stripe Checkout, or a Sri Lankan gateway). The provider handles card data. Our servers receive only a webhook with the provider reference and status. Webhook signatures are verified. Secret keys are never in frontend code. Card details are never stored.

Admin capabilities to build: review donation intents, verify payments, approve or reject tributes, manage volunteer applications, create monthly programs, upload verified event photographs, publish impact reports, set program status.

## 4. Before collecting any money (blockers)

These are not coding tasks. Do them first.

1. **Legal form and compliance in Sri Lanka.** Take advice on how a volunteer or charity fundraising activity must be registered, whether a company can collect donations, foreign-currency receipts, banking, and tax. Do not claim charity registration or tax benefits unless they exist.
2. **Financial process.** A dedicated bank account, a written policy for receiving, recording, receipting and spending funds, who approves spending, and how costs are disclosed.
3. **Allocation and cost disclosure.** Publish how each contribution is split, including administrative costs, on the "Where contributions go" section.
4. **Receipts and records.** Issue a receipt for every verified payment and keep records for the legally required period.
5. **Hospital and partner permission.** For A Meal of Hope, obtain written permission from the hospital and authorities before any activity or any public claim. Record the permission reference in `meal_distribution_records.partner_permission_ref`.
6. **Photograph consent for children.** Never publish identifiable photographs of patients or children without documented consent from a parent or guardian and the institution.
7. **Currency and fees.** Decide which currencies are accepted, who bears provider fees, and publish it. Never display invented exchange rates.
8. **Privacy.** Update the privacy notice with the processors used (Netlify, database, payment provider), retention periods, and how to request deletion.

When all of the above are done, set `payments.enabled = true` in `src/lib/volunteer.ts` only after the checkout is wired and tested.

## 5. Data protection

- Collect the minimum. No card data, no government IDs, no unnecessary sensitive data.
- Private tributes and anonymous donors are never shown. Donation amounts are never shown publicly.
- Consent is recorded per purpose with the policy version (`consent_records`).
- Retention: unverified personal data is removed after 24 months (`purge_expired()`); verified financial records are kept for the legally required period. Confirm periods with an accountant.
- Deletion: a donor can ask for a tribute to be corrected or removed at any time. Remove the entry from `src/data/tributes.ts` (and its photo) and redeploy, or delete the row once the database exists.

## 6. Testing checklist (re-run before launch)

Routes, form validation, photo restrictions, consent rules, search and filter, navigation, production build, accessibility (axe), mobile layout, and "no admin route is public". Add: webhook signature tests, role-based access tests against the database, and a restore test for backups.
