/** Application page: checks the CV, then sends the form. */
import { applicationMail, cvProblem } from "../mail";
import { $, type Cleanup } from "./dom";
import { mountSend } from "./send";

export function mountApply(root: HTMLElement): Cleanup {
  const off = new AbortController();
  const form = $<HTMLFormElement>("form", root)!;
  const cv = $<HTMLInputElement>('[name="cv"]', form)!;
  const link = $<HTMLInputElement>('[name="link"]', form)!;

  const check = () => {
    const f = cv.files?.[0];
    cv.setCustomValidity(f ? (cvProblem(f) ?? "") : link.value.trim() ? "" : "Add your CV, or a link to your work below.");
  };
  check();
  form.addEventListener("input", check, { signal: off.signal });
  form.addEventListener("sent", check, { signal: off.signal });
  const undo = mountSend(form, "application", (v) => applicationMail(v, form.dataset.role || v("role")));
  return () => {
    off.abort();
    undo();
  };
}
