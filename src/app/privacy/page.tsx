import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Privacy Notice", "How Soluva Technologies handles the details you send through this website.", "/privacy", "home");

const sections = [
  ["What we collect", "Only what you type into our forms. Contact: name, business email, company, industry, service and message. Demo request: name, email, company, country, topic, preferred date and time and your note. Feedback: name, email, company, country, service, rating and your comments."],
  ["Why we use it", "To reply to you and to improve our work. Feedback is published only if you tick the permission box, and your email address is never published. We do not sell your details."],
  ["Where it is processed", "Form submissions are received and stored by Netlify, our website hosting provider, which may process data outside Sri Lanka."],
  ["How long we keep it", "For as long as needed to handle your enquiry and any follow-up, and no longer than 24 months unless a business relationship or the law requires it."],
  ["Your choices", "You can ask to see, correct or delete your details, or withdraw consent, by sending a request through the contact form until an official email address is published."],
  ["Cookies and tracking", "This website does not set advertising or analytics cookies."],
];

export default function Privacy() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-16">
      <h1 className="text-4xl sm:text-5xl">Privacy notice</h1>
      <p className="mt-5 text-slate-600">Last updated December 2026.</p>
      {sections.map(([h, t]) => (<section key={h} className="mt-8"><h2 className="text-xl">{h}</h2><p className="mt-2">{t}</p></section>))}
    </div>
  );
}
