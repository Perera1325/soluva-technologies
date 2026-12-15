import { PageHero } from "@/components/Blocks";
import { ContactForm } from "@/components/ContactForm";
import { pageMeta } from "@/lib/seo";
import { contact, regionalContacts } from "@/lib/site";

export const metadata = pageMeta("Contact", "Send a business enquiry to Soluva Technologies.", "/contact", "contact");

export default function Contact() {
  return (
    <>
      <PageHero title="Tell us what is slowing you down" intro="Describe the problem in your own words. You do not need to know which technology would solve it." />
      <section className="bg-mist py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <ContactForm />
          <aside>
            <h2 className="text-2xl">Contact details</h2>
            <dl className="mt-5 space-y-4">
              <div><dt className="font-semibold">Official email</dt><dd className="text-slate-600">{contact.email ?? "To be announced"}</dd></div>
              <div><dt className="font-semibold">Phone</dt><dd className="text-slate-600">{contact.phone ?? "To be announced"}</dd></div>
              <div><dt className="font-semibold">Social links</dt><dd className="text-slate-600">{[contact.linkedin, contact.facebook].filter(Boolean).join(", ") || "To be announced"}</dd></div>
              <div><dt className="font-semibold">Location</dt><dd className="text-slate-600">Sri Lanka</dd></div>
            </dl>
            {regionalContacts.map(({ region, person }) => (
              <div key={region}>
                <h2 className="mt-10 text-2xl">{region}</h2>
                <p className="mt-3 text-slate-600">Clients in {region} can reach {person.name} directly for enquiries and support.</p>
                <p className="mt-3"><a className="btn btn-spark" href={`tel:${person.phone!.replace(/\s/g, "")}`}>Call {person.phone}</a></p>
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
