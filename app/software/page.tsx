import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SoftwareStudioContent from "@/components/software/software-studio-content";

export const metadata: Metadata = {
  title: "Bamboos Software Studio — Mobile Apps, Creative Software & Games",
  description:
    "Independent mobile applications, creative software and interactive entertainment developed and published by Bamboos, including NOW – Meet Your Friends, B&W Camera, EMPIRES: Dawn of Civilization, WildSwitch, AURA: AI Reality Camera, MeetBrief, and Offshore Fly.",
  alternates: {
    canonical: "https://www.bamboos.sk/software",
  },
  openGraph: {
    title: "Bamboos Software Studio",
    description:
      "Independent mobile applications, creative software and interactive entertainment developed and published by Bamboos for iOS and Android.",
    url: "https://www.bamboos.sk/software",
    siteName: "Bamboos",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bamboos Software Studio",
    description:
      "Independent mobile applications, creative software and interactive entertainment developed and published by Bamboos for iOS and Android.",
  },
};

export default function SoftwareStudioPage() {
  return (
    <main
      id="top"
      className="min-h-screen overflow-x-hidden bg-[#05070b] text-white"
    >
      <SiteHeader subtitle="SOFTWARE STUDIO" activePath="/software" />
      <SoftwareStudioContent />
    </main>
  );
}
