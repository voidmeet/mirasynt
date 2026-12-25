import { Hero } from "@/components/home/hero";
import { ServiceIndex } from "@/components/home/service-index";
import { Deliverables } from "@/components/sections/deliverables";
import { Closing, Engagement, Faq, Principles, StartSmall } from "@/components/sections/shared";
import { JsonLd } from "@/components/ui/json-ld";
import { faqs } from "@/data/content";
import { site } from "@/data/site";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};
const websiteLd = { "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url };

export default function HomePage() {
  return (
    <>
      <JsonLd data={websiteLd} />
      <JsonLd data={faqLd} />
      <Hero />
      <ServiceIndex />
      <Deliverables />
      <Engagement />
      <Principles />
      <StartSmall />
      <Faq />
      <Closing />
    </>
  );
}
