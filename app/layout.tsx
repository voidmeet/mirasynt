import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/providers/motion";
import { Cursor } from "@/components/providers/cursor";
import { JsonLd } from "@/components/ui/json-ld";
import { site } from "@/data/site";

const michroma = localFont({
  src: [{ path: "./fonts/Michroma-Regular.woff2", weight: "400", style: "normal" }],
  variable: "--font-michroma",
  display: "swap",
});

const schibsted = localFont({
  src: [
    { path: "./fonts/SchibstedGrotesk-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/SchibstedGrotesk-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/SchibstedGrotesk-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-schibsted",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: ${site.tagline} Software studio for web, mobile, cloud and AI`,
    template: `%s · ${site.name}`,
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
  themeColor: "#070B24",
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${michroma.variable} ${schibsted.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={organizationLd} />
      </head>
      <body className="overflow-x-clip">
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <Cursor />
      </body>
    </html>
  );
}
