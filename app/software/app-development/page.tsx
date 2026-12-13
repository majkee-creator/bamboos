import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import AppDevelopmentContent from "@/components/software/app-development-content";

export const metadata: Metadata = {
  title:
    "Custom App Development — Native iOS, Android & AI Software | Bamboos Software Studio",
  description:
    "Custom iOS and Android app development, AI-powered applications, and enterprise software by Bamboos Software Studio in Bratislava, Slovakia. Starting from €15,000.",
  keywords: [
    "Custom iOS app development",
    "Premium mobile app development",
    "Native iPhone app development company",
    "Custom Android app development",
    "AI application development company",
    "Mobile app development Europe",
    "App development Slovakia",
    "International software development studio",
  ],
  alternates: {
    canonical: "https://www.bamboos.sk/software/app-development",
  },
  openGraph: {
    title: "Custom App Development — Bamboos Software Studio",
    description:
      "Your vision. Engineered into reality. Native iOS, Android, AI-powered applications, and custom software starting from €15,000.",
    url: "https://www.bamboos.sk/software/app-development",
    siteName: "Bamboos",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom App Development — Bamboos Software Studio",
    description:
      "Native iOS, Android, AI-powered applications, and custom software starting from €15,000.",
  },
};

const SERVICE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Custom App Development",
  serviceType: "Mobile Application & Custom Software Development",
  description:
    "Native iOS, native Android, cross-platform mobile ecosystems, AI-powered applications, and custom software engineering.",
  url: "https://www.bamboos.sk/software/app-development",
  provider: {
    "@type": "Organization",
    name: "Bamboos s.r.o.",
    url: "https://www.bamboos.sk/software",
    email: "info@bamboos.sk",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bajkalská 9/B",
      addressLocality: "Bratislava",
      addressCountry: "SK",
    },
  },
  areaServed: [
    { "@type": "Place", name: "Europe" },
    { "@type": "Country", name: "Slovakia" },
    { "@type": "Place", name: "Worldwide" },
  ],
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "EUR",
    lowPrice: "15000",
    offerCount: 5,
  },
};

export default function AppDevelopmentPage() {
  return (
    <main
      id="top"
      className="min-h-screen overflow-x-hidden bg-[#05070b] text-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />
      <SiteHeader
        subtitle="SOFTWARE STUDIO"
        activePath="/software/app-development"
      />
      <AppDevelopmentContent />
    </main>
  );
}
