import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Enhancer } from "@/components/layout/enhancer";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Loader } from "@/components/layout/loader";
import { JsonLd } from "@/components/ui/json-ld";
import { Progress } from "@/components/ui/scroll";
import { site } from "@/data/site";

const familjen = localFont({
  src: "./fonts/FamiljenGrotesk-Variable.woff2",
  weight: "400 700",
  variable: "--font-familjen",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: IT company for software, cloud, AI and design`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "software development company",
    "web development",
    "mobile app development",
    "cloud engineering",
    "DevOps",
    "AI solutions",
    "automation",
    "UI/UX design",
    "IT services India",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    url: site.url,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title: `${site.name}: ${site.tagline}`, description: site.description },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = {
  themeColor: "#35093A",
  width: "device-width",
  initialScale: 1,
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/icon.svg`,
  slogan: site.tagline,
  description: site.description,
  email: site.email,
  contactPoint: site.phones.map((p) => ({
    "@type": "ContactPoint",
    telephone: p.tel,
    contactType: "sales",
    email: site.email,
    availableLanguage: ["English"],
  })),
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressCountry: "IN" },
};

/**
 * Runs before first paint. "motion": the visitor is fine with movement. "live": the home page can pin
 * its three scenes to the screen, which needs movement and enough height. "is-loading": show the loading screen.
 */
const boot = `(function(d){var m=function(q){return matchMedia(q).matches};d.classList.add("is-loading");if(m("(prefers-reduced-motion: no-preference)")){d.classList.add("motion");if(m("(min-height: 620px)"))d.classList.add("live")}})(document.documentElement)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={familjen.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <JsonLd data={organizationLd} />
      </head>
      <body>
        <Loader />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Progress />
        <Enhancer />
      </body>
    </html>
  );
}
