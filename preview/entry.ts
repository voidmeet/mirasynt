/*
 * Static preview: runs the site's own behaviour code (lib/client) on the exported HTML,
 * without the Next.js runtime. The only difference is that the forms are never sent.
 */
import { enhance } from "../lib/client/enhance";

document.addEventListener("submit", (e) => {
  e.preventDefault();
  e.stopImmediatePropagation();
  const status = document.querySelector("[data-status]");
  if (status) status.textContent = "This is a preview, so nothing was sent.";
}, true);

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => enhance());
else enhance();
