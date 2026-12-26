import { CopyButton } from "@/components/ui/copy-button";
import { site } from "@/data/site";

/** The end of a form: send button, and what happened. Works through lib/client/send.ts. */
export function Send({ label, note, sent, attach }: { label: string; note: string; sent: { title: string; body: string }; attach?: boolean }) {
  return (
    <>
      <div className="mt-10">
        <div className="absolute left-[-9999px]" aria-hidden="true">
          <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <button type="submit" className="block-btn btn-plum w-full text-xl sm:w-auto sm:px-9">{label}</button>
        <p data-status role="status" data-note={note} className="mt-6 text-ink-soft">{note}</p>
      </div>
      <div data-sent hidden tabIndex={-1} className="mt-10 bg-pista p-6 text-plum outline-none sm:p-8">
        <h2 className="text-d-3">{sent.title}</h2>
        <p className="mt-2 text-lg">{sent.body}</p>
      </div>
      <div data-ready hidden tabIndex={-1} className="mt-10 bg-rose p-6 text-plum outline-none sm:p-8">
        <h2 className="text-d-3">We could not send it from here</h2>
        <p className="mt-2 text-lg">Nothing is lost. Open it in your own email{attach ? ", attach your CV" : ""} and press send. It goes to {site.email}.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-4">
          <a data-gmail href="https://mail.google.com/" target="_blank" rel="noopener noreferrer" className="block-btn btn-plum">Open in Gmail</a>
          <a data-mail href={`mailto:${site.email}`} className="block-btn btn-white">Open email app</a>
          <CopyButton value="" label="the text" />
        </div>
      </div>
    </>
  );
}
