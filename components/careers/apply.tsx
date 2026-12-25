import Link from "next/link";
import { Render } from "@/components/blocks/render";
import { CopyButton } from "@/components/ui/copy-button";
import { field } from "@/components/ui/field";
import { roles, type teams } from "@/data/roles";
import { site } from "@/data/site";

const ways = ["Full-time", "Part-time", "By project"];

/** The application form, with the chosen position beside it (above it on a phone). Works through lib/client/apply.ts. */
export function Apply({ role, team, requirements }: { role?: string; team?: (typeof teams)[number]; requirements?: string[] }) {
  return (
    <section data-apply data-solid className="grid border-t-[4rem] border-plum pb-[11vw] lg:grid-cols-2 lg:border-t-[5rem] lg:pb-0">
      <div className="apply-panel relative flex flex-col overflow-hidden text-white lg:sticky lg:top-20 lg:h-[calc(100svh-5rem)]">
        <div className="relative z-10 px-5 pt-9 sm:px-8 lg:pl-12 lg:pr-10 lg:pt-12 2xl:pl-[max(3rem,calc((100vw-90rem)/2+3rem))]">
          <p className="text-lead">{role ? "You are applying for" : "Don't see your role?"}</p>
          <h1 className="mt-1 text-d-2">{role ?? "Send us your profile"}</h1>
          {team && <p className="mt-3 text-lead text-pista">{team.title} team</p>}
          <Link href="/careers#roles" className="text-link mt-5 inline-block text-white">{role ? "Choose another role" : `See all ${roles.length} open roles`}</Link>
        </div>
        <Render name={team ? `team-${team.id}` : "step-1"} className="apply-picture h-72 w-full sm:h-80 lg:h-auto lg:min-h-0 lg:flex-1" sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>

      <div className="on-light bg-white lg:pb-40">
        <form data-to={site.email} data-role={role ?? ""} className="px-5 py-14 sm:px-8 lg:max-w-[46rem] lg:px-14 lg:pt-14">
          {requirements && (
            <div className="mb-10">
              <h2 className="text-d-3">What you bring</h2>
              <ul className="mt-4">
                {requirements.map((r) => <li key={r} className="border-t-2 border-plum/15 py-2.5 text-lg">{r}</li>)}
              </ul>
            </div>
          )}

          <fieldset className="grid gap-5 sm:grid-cols-2">
            <legend className="mb-4 text-d-3 font-bold">About you</legend>
            {!role && <label className="font-bold sm:col-span-2">The role you want<input name="role" required className={`${field} font-normal`} /></label>}
            <label className="font-bold">Your name<input name="name" required autoComplete="name" className={`${field} font-normal`} /></label>
            <label className="font-bold">Email<input name="email" type="email" required autoComplete="email" className={`${field} font-normal`} /></label>
            <label className="font-bold sm:col-span-2">Phone, if you prefer a call<input name="phone" type="tel" autoComplete="tel" className={`${field} font-normal`} /></label>
          </fieldset>

          <fieldset className="mt-10">
            <legend className="text-d-3 font-bold">How you want to work</legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {ways.map((t, i) => (
                <label key={t} className="flex min-h-12 cursor-pointer items-center border-2 border-plum px-4 text-lg has-[:checked]:bg-plum has-[:checked]:font-bold has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-wine">
                  <input type="radio" name="way" value={t} defaultChecked={i === 0} className="sr-only" />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-10">
            <h2 className="text-d-3">Your work</h2>
            <label className="mt-4 block font-bold">Link to your CV, portfolio, GitHub or LinkedIn<input name="link" autoComplete="url" inputMode="url" className={`${field} font-normal`} /></label>
            <label className="mt-5 block font-bold">Why you fit this role<textarea name="message" required rows={5} className={`${field} resize-y font-normal`} /></label>
          </div>

          <div className="mt-10">
            <button type="submit" className="block-btn btn-plum w-full text-xl sm:w-auto sm:px-9">Continue to send</button>
            <p className="mt-6 text-ink-soft">We write the application for you. You send it from your own email, with your CV attached.</p>
          </div>

          <div data-ready hidden tabIndex={-1} className="mt-10 bg-pista p-6 text-plum outline-none sm:p-8">
            <h2 className="text-d-3">Ready to send</h2>
            <p className="mt-2 text-lg">Open it in your email, attach your CV and press send. It goes to {site.email}.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-4">
              <a data-gmail href="https://mail.google.com/" target="_blank" rel="noopener noreferrer" className="block-btn btn-plum">Open in Gmail</a>
              <a data-mail href={`mailto:${site.email}`} className="block-btn btn-white">Open email app</a>
              <CopyButton value="" label="the application" />
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
