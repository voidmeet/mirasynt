import type { Metadata } from "next";
import { Brief } from "@/components/contact/brief";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Start a project with Mirasynt. Describe what you need, call, or email ${site.email}. We reply within one business day.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <Brief />;
}
