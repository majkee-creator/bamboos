import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SoftwareStudioContent from "@/components/software/software-studio-content";
import { PUBLISHED_APPS } from "@/lib/software-catalog";

export const metadata: Metadata = {
  title: "Bamboos Software Studio — Mobile Apps, Creative Software & Games",
  description:
    "Independent mobile applications, creative software and interactive entertainment developed and published by Bamboos, including NOW – Meet Your Friends, B&W Camera, EMPIRES: Dawn of Civilization, WildSwitch, AURA: AI Reality Camera, MeetBrief, Offshore Fly, GLOW, and LEGACY — Preserve Your Life.",
  alternates: {
    canonical: "https://www.bamboos.sk/software",
  },
  openGraph: {
    title: "Bamboos Software Studio",
    description:
      "Independent mobile applications, creative software and interactive entertainment developed and published by Bamboos for iOS, iPadOS, macOS, and Android.",
    url: "https://www.bamboos.sk/software",
    siteName: "Bamboos",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bamboos Software Studio",
    description:
      "Independent mobile applications, creative software and interactive entertainment developed and published by Bamboos for iOS, iPadOS, macOS, and Android.",
  },
};

const SOFTWARE_CATALOG_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Bamboos Software Studio — Published Applications",
  url: "https://www.bamboos.sk/software",
  numberOfItems: PUBLISHED_APPS.length,
  itemListElement: PUBLISHED_APPS.map((app, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareApplication",
      name: app.name,
      description: app.description,
      applicationCategory: app.category,
      operatingSystem: app.platforms.join(", "),
      url: app.websiteUrl ?? app.appStoreUrl,
      downloadUrl: app.appStoreUrl || undefined,
      installUrl: app.appStoreUrl || undefined,
      sameAs: [app.appStoreUrl, app.googlePlayUrl, app.websiteUrl].filter(
        Boolean
      ),
      publisher: {
        "@type": "Organization",
        name: "Bamboos s.r.o.",
        url: "https://www.bamboos.sk/software",
      },
      ...(app.appStoreUrl
        ? {
            offers: {
              "@type": "Offer",
              availability: "https://schema.org/InStock",
              url: app.appStoreUrl,
            },
          }
        : {}),
    },
  })),
};

export default function SoftwareStudioPage() {
  return (
    <main
      id="top"
      className="min-h-screen overflow-x-hidden bg-[#05070b] text-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SOFTWARE_CATALOG_JSON_LD),
        }}
      />
      <SiteHeader subtitle="SOFTWARE STUDIO" activePath="/software" />
      <SoftwareStudioContent />
    </main>
  );
}
