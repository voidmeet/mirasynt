/** Works through lib/client/enhance.ts; hidden where the clipboard isn't available. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  return (
    <button type="button" hidden data-copy={value} aria-label={`Copy ${label}`} className="text-link min-h-11 shrink-0 text-base">
      <span data-copy-word aria-live="polite">Copy</span>
    </button>
  );
}
