import { PageTop } from "@/components/sections/page-top";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <PageTop title="Page not found" intro="The page has moved or no longer exists. The home page and the service list are good places to start." shot="contact">
      <div className="flex flex-wrap items-center gap-4">
        <Button href="/">Go to the home page</Button>
        <Button href="/services" look="line">See all services</Button>
      </div>
    </PageTop>
  );
}
