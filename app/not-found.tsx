import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[86svh] items-center overflow-hidden pt-24">
      <div className="starfield absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-star-glow opacity-40 blur-3xl" aria-hidden="true" />
      <div className="shell relative">
        <p className="text-flare">Error 404</p>
        <h1 className="mt-6 max-w-[18ch] text-d-1">This page drifted out of orbit</h1>
        <p className="mt-6 max-w-md text-lead text-star-muted">It has moved, or it never existed.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="ghost">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
