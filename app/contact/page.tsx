import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { ContactForm } from "@/components/contact/contact-form";
import { Lines } from "@/components/sections/blocks";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with Mirasynt. Email ${site.email} or call us — we reply within one business day.`,
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  { title: "We reply", body: "Within one business day, with questions or a time for a call." },
  { title: "Intro call", body: "30 minutes to understand your goals, constraints and timeline." },
  { title: "Written plan", body: "A scope, approach and estimate — before you commit to anything." },
];

export default function ContactPage() {
  return (
    <section className="grid-paper relative pb-24 pt-32 lg:pb-36 lg:pt-44">
      <div className="shell grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label fade-in">Contact</p>
          <h1 className="rise mt-6 text-display-lg font-semibold">
            <Lines
              lines={[
                "Let's build",
                <span key="a" className="serif-accent text-accent">
                  something.
                </span>,
              ]}
            />
          </h1>
          <p className="fade-in mt-8 max-w-md text-lg leading-relaxed text-ink-muted" style={{ "--d": "350ms" } as React.CSSProperties}>
            Tell us a little about your project. No sales script — you&apos;ll talk to the people who&apos;d
            actually build it.
          </p>

          <div className="mt-12 space-y-3">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-paper-raised p-5">
              <a href={`mailto:${site.email}`} className="flex min-w-0 items-center gap-4">
                <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span className="truncate text-lg font-medium">{site.email}</span>
              </a>
              <CopyButton value={site.email} label="email address" />
            </div>
            {site.phones.map((p) => (
              <div key={p.tel} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-paper-raised p-5">
                <a href={`tel:${p.tel}`} className="flex items-center gap-4">
                  <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span className="text-lg font-medium">{p.display}</span>
                </a>
                <CopyButton value={p.tel} label="phone number" />
              </div>
            ))}
          </div>

          <div className="mt-12">
            <p className="label">What happens next</p>
            <ol className="mt-5 border-t border-ink">
              {nextSteps.map((s, i) => (
                <li key={s.title} className="flex gap-5 border-b border-line py-5">
                  <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className="block font-semibold">{s.title}</span>
                    <span className="text-ink-muted">{s.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[2rem] border border-line bg-paper p-6 shadow-[0_1px_0_rgba(12,12,14,0.04),0_30px_60px_-30px_rgba(12,12,14,0.18)] sm:p-10 lg:p-12">
            <h2 className="text-2xl font-semibold tracking-[-0.03em]">Project brief</h2>
            <p className="mt-2 text-ink-muted">Takes about two minutes.</p>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
