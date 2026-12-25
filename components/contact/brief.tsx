import { Outline, Picture, Piece } from "@/components/blocks/picture";
import { engagementModels, skills } from "@/data/content";
import { services } from "@/data/services";
import { site } from "@/data/site";

const timings = ["As soon as possible", "In 1 to 3 months", "Later than that", "Just exploring"];
const field = "mt-2 block w-full border-2 border-plum bg-white px-4 py-3 text-lg text-plum placeholder:text-ink-soft/80 focus:outline focus:outline-[3px] focus:outline-offset-0 focus:outline-wine";

/** The contact form is a table: every block you put on the m writes one line of the brief. */
export function Brief() {
  const map = Object.fromEntries(services.map((s) => [s.slug, { title: s.title, pieces: s.pieces }]));
  return (
    <section data-brief data-top className="grid border-t-[4rem] border-plum lg:grid-cols-2 lg:border-t-[5rem]">
      <div data-brief-table className="surface surface-forest relative overflow-hidden text-white lg:sticky lg:top-20 lg:h-[calc(100svh-5rem)]">
        <div className="flex h-full flex-col px-5 pb-6 pt-9 sm:px-8 lg:pb-8 lg:pl-12 lg:pr-10 lg:pt-12 2xl:pl-[max(3rem,calc((100vw-90rem)/2+3rem))]">
          <div className="above-table">
            <h1 className="text-d-2">Build your brief</h1>
            <p className="mt-4 max-w-md text-lead">Put the pieces you need on the m. Each one writes a line for you.</p>
          </div>
          <div data-slot className="relative mt-6 flex h-52 items-center justify-center sm:h-64 lg:h-auto lg:min-h-40 lg:flex-1">
            <Outline />
            <Picture name="m" className="flat h-full max-h-72 w-full" />
          </div>
          <div data-tray className="mt-4 hidden h-40 sm:h-48 lg:h-[27%] [.has-table_&]:block" aria-hidden="true" />
        </div>
      </div>

      <div className="on-light bg-white">
        <form
          data-to={site.email}
          data-models={JSON.stringify(engagementModels.map(({ title, duration }) => ({ title, duration })))}
          data-services={JSON.stringify(map)}
          className="px-5 py-14 sm:px-8 lg:max-w-[46rem] lg:px-14 lg:pb-24 lg:pt-14"
        >
          <fieldset>
            <legend className="text-d-3 font-bold">What goes in</legend>
            <div className="mt-5 grid sm:grid-cols-2 sm:gap-x-8">
              {skills.map((s) => (
                <label key={s.piece} className="group flex min-h-14 cursor-pointer items-center gap-4 border-b-2 border-plum/15 py-2 text-lg has-[:checked]:border-plum has-[:checked]:font-bold has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-wine">
                  <input type="checkbox" name="piece" value={s.piece} data-line={s.line} className="sr-only" />
                  <Piece id={s.piece} tone="light" className="h-7 w-7 shrink-0 opacity-30 transition-opacity group-has-[:checked]:opacity-100" />
                  <span className="flex-1">{s.line}</span>
                  <span aria-hidden="true" className="text-base font-bold text-wine opacity-0 group-has-[:checked]:opacity-100">In</span>
                </label>
              ))}
            </div>
            <p data-fit aria-live="polite" className="mt-5 min-h-[3em] text-ink-soft">Not sure? Leave it empty and just write to us.</p>
          </fieldset>

          <div className="mt-9">
            <label htmlFor="message" className="text-d-3 font-bold">In your own words</label>
            <textarea id="message" name="message" required rows={5} placeholder="What are you building, and who is it for?" className={`${field} mt-4 resize-y`} />
          </div>

          <fieldset className="mt-10">
            <legend className="text-d-3 font-bold">When</legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {timings.map((t, i) => (
                <label key={t} className="flex min-h-12 cursor-pointer items-center border-2 border-plum px-4 text-lg has-[:checked]:bg-plum has-[:checked]:font-bold has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-wine">
                  <input type="radio" name="timing" value={t} defaultChecked={i === 1} className="sr-only" />
                  {t}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-10 grid gap-5 sm:grid-cols-2">
            <legend className="mb-4 text-d-3 font-bold">Who are we talking to</legend>
            <label className="font-bold">Your name<input name="name" required autoComplete="name" className={`${field} font-normal`} /></label>
            <label className="font-bold">Work email<input name="email" type="email" required autoComplete="email" className={`${field} font-normal`} /></label>
            <label className="font-bold sm:col-span-2">Company, if you have one<input name="company" autoComplete="organization" className={`${field} font-normal`} /></label>
          </fieldset>

          <div className="mt-10">
            <button type="submit" className="block-btn btn-plum w-full text-xl sm:w-auto sm:px-9">Send this brief</button>
            <p data-status aria-live="polite" className="mt-6 text-ink-soft">
              This opens your email app with the brief written out, ready to send to {site.email}.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
