import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="grid-paper flex min-h-[80svh] items-center pt-24">
      <div className="shell">
        <p className="label">Error 404</p>
        <h1 className="mt-6 text-display-lg font-semibold">
          This page didn&apos;t <span className="serif-accent text-accent">converge.</span>
        </h1>
        <p className="mt-6 max-w-md text-lg text-ink-muted">
          The page you&apos;re looking for has moved or never existed.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact" variant="secondary">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
