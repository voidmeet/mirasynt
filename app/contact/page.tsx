import type { Metadata } from "next";
import { Brief } from "@/components/contact/brief";
import { CopyButton } from "@/components/ui/copy-button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with Mirasynt. Build your brief from eight pieces, or email ${site.email}. We reply within one business day.`,
  alternates: { canonical: "/contact" },
};

const next = [
  { title: "We reply", body: "Within one business day, with questions or a time for a call." },
  { title: "We talk", body: "Thirty minutes about your goals, limits and timing, with the people who would build it." },
  { title: "You get a plan", body: "Scope, approach and estimate in writing, before you commit to anything." },
];

export default function ContactPage() {
  return (
    <>
      <Brief />
      <section className="on-light bg-pista py-20 text-plum lg:py-28" aria-labelledby="direct-title">
        <div className="shell grid gap-x-10 gap-y-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="direct-title" className="text-d-2">Or just call</h2>
            <ul className="mt-8">
              {[...site.phones.map((p) => ({ href: `tel:${p.tel}`, text: p.display, value: p.tel, label: "phone number" })), { href: `mailto:${site.email}`, text: site.email, value: site.email, label: "email address" }].map((c) => (
                <li key={c.href} className="flex items-center justify-between gap-5 border-t-2 border-plum py-4 last:border-b-2">
                  <a href={c.href} className="text-xl font-bold hover:underline sm:text-d-3">{c.text}</a>
                  <CopyButton value={c.value} label={c.label} />
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <h2 className="text-d-3">What happens next</h2>
            <ol className="mt-6 space-y-6">
              {next.map((s, i) => (
                <li key={s.title}>
                  <h3 className="text-xl">{i + 1}. {s.title}</h3>
                  <p className="mt-1 text-lg">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
