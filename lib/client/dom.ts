export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

export type Cleanup = () => void;

const has = (c: string) => document.documentElement.classList.contains(c);
/** Set by the inline script in the document head, before first paint. */
export const isLive = () => has("live");
