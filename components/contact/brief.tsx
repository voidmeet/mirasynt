import { CopyButton } from "@/components/ui/copy-button";
import { skills } from "@/data/content";
import { services } from "@/data/services";
import { site } from "@/data/site";

const timings = ["As soon as possible", "In 1 to 3 months", "Later", "Not decided yet"];
const field = "mt-2 block w-full border border-plum/50 bg-white px-4 py-3 text-lg font-normal text-plum placeholder:text-ink-soft/80 focus:outline focus:outline-[3px] focus:outline-offset-0 focus:outline-wine";
const pick = "flex min-h-12 cursor-pointer items-center border border-plum/50 px-4 py-2 has-[:checked]:border-plum has-[:checked]:bg-plum has-[:checked]:font-bold has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-wine";

const next = [
  { title: "We reply", body: "Within one business day, with questions or a time for a call." },
  { title: "We talk", body: "Thirty minutes about your goals, constraints and timing, with the people who would build it." },
  { title: "You get a plan", body: "Scope, approach and estimate in writing, before you commit to anything." },
];

export function Brief() {
  const map = Object.fromEntries(services.map((s) => [s.slug, { title: s.title, needs: s.pieces }]));
  const direct = [...site.phones.map((p) => ({ href: `tel:${p.tel}`, text: p.display, value: p.tel, label: "phone number" })), { href: `mailto:${site.email}`, text: site.email, value: site.email, label: "email address" }];
  return (
    <section className="grid lg:grid-cols-12">
      <div className="tint-plum px-5 pb-16 pt-28 text-white sm:px-8 lg:col-span-5 lg:pb-24 lg:pl-12 lg:pr-14 lg:pt-40 2xl:pl-[max(3rem,calc((100vw-90rem)/2+3rem))]">
        <h1 className="text-d-2">Tell us about your project</h1>
        <p className="mt-5 max-w-md text-lead text-lilac">Write a few lines, call, or email. You talk to the people who would do the work.</p>
        <ul className="mt-10">
          {direct.map((c) => (
            <li key={c.href} className="flex items-center justify-between gap-5 border-t border-white/35 py-3 last:border-b">
              <a href={c.href} className="text-xl font-bold hover:underline">{c.text}</a>
              <CopyButton value={c.value} label={c.label} />
            </li>
          ))}
        </ul>
        <h2 className="mt-14 text-d-3">What happens next</h2>
        <ol className="mt-5 space-y-5">
          {next.map((s, i) => (
            <li key={s.title}>
              <h3 className="text-lg">{i + 1}. {s.title}</h3>
              <p className="mt-0.5 max-w-md text-lilac">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>

      <form data-brief data-to={site.email} data-services={JSON.stringify(map)} className="on-light bg-white px-5 py-16 sm:px-8 lg:col-span-7 lg:px-16 lg:pb-24 lg:pt-40 2xl:pr-[max(3rem,calc((100vw-90rem)/2+3rem))]">
        <label className="block text-xl font-bold">
          What do you need to build or fix?
          <textarea name="message" required rows={6} placeholder="What it should do, who will use it, and what exists today." className={`${field} resize-y`} />
        </label>

        <fieldset className="mt-10">
          <legend className="text-xl font-bold">Which parts do you need?</legend>
          <p className="mt-1 text-ink-soft">Optional. Choose any that apply.</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {skills.map((s) => (
              <label key={s.piece} className={pick}>
                <input type="checkbox" name="need" value={s.line} data-id={s.piece} className="sr-only" />
                {s.line}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-10">
          <legend className="text-xl font-bold">When would you like to start?</legend>
          <div className="mt-4 flex flex-wrap gap-2.5">
            {timings.map((t, i) => (
              <label key={t} className={pick}>
                <input type="radio" name="timing" value={t} defaultChecked={i === 1} className="sr-only" />
                {t}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          <label className="font-bold">Your name<input name="name" required autoComplete="name" className={field} /></label>
          <label className="font-bold">Work email<input name="email" type="email" required autoComplete="email" className={field} /></label>
          <label className="font-bold sm:col-span-2">Company, if you have one<input name="company" autoComplete="organization" className={field} /></label>
        </div>

        <button type="submit" className="btn btn-plum mt-10 w-full sm:w-auto">Write the email</button>
        <p data-status aria-live="polite" className="mt-5 max-w-xl text-ink-soft">
          This opens your email app with everything filled in, ready to send to {site.email}.
        </p>
      </form>
    </section>
  );
}
