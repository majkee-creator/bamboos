"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  LifeBuoy,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import {
  IN_DEVELOPMENT_PROJECTS,
  PUBLISHED_APPS,
  type PublishedApp,
} from "@/lib/software-catalog";
import { SERVICE_TIERS } from "@/lib/app-development-data";

type LightboxState = {
  appName: string;
  screenshots: { src: string; alt: string }[];
  index: number;
  orientation: "landscape" | "portrait";
};

function AppleGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.09-.52 2.72-1.3z" />
    </svg>
  );
}

function GooglePlayGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4 shrink-0"
    >
      <path d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.33V3.144c0-.517.224-.995.61-1.33zm1.42-.916l11.27 6.49-2.81 2.81-8.46-9.3zm12.48 7.187l2.97 1.71c.97.56.97 1.96 0 2.52l-2.97 1.71-3.1-3.1 3.1-2.84zM5.03 23.102l8.46-9.3 2.81 2.81-11.27 6.49z" />
    </svg>
  );
}

function AppShowcaseCard({
  app,
  index,
  onSelectScreenshot,
}: {
  app: PublishedApp;
  index: number;
  onSelectScreenshot: (app: PublishedApp, shotIndex: number) => void;
}) {
  const isLandscape = app.orientation === "landscape";
  const isFeatured = Boolean(app.featured);

  return (
    <motion.article
      id={`app-${app.slug}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.15) }}
      className={`scroll-mt-28 overflow-hidden rounded-3xl border transition-colors ${
        isFeatured
          ? "border-blue-400/30 bg-gradient-to-br from-blue-500/[0.09] via-white/[0.03] to-white/[0.015] shadow-[inset_0_1px_0_rgba(147,197,253,0.18),0_24px_60px_rgba(0,0,0,0.45)] hover:border-blue-400/45"
          : "border-white/10 bg-white/[0.025] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-white/20"
      }`}
    >
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-10">
        {/* App details */}
        <div className="min-w-0 lg:col-span-5">
          {isFeatured && (
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-blue-200">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Featured Release</span>
            </div>
          )}

          <div className="flex items-start gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[18px] border border-white/15 bg-black shadow-[0_12px_32px_rgba(0,0,0,0.5)] sm:h-20 sm:w-20 sm:rounded-[22px]">
              <Image
                src={app.icon}
                alt={`${app.name} app icon`}
                fill
                sizes="80px"
                priority={isFeatured}
                className="object-cover"
              />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white/75">
                  {app.category}
                </span>
                {app.subtitle && (
                  <span className="rounded-full border border-white/12 bg-white/[0.03] px-2.5 py-0.5 text-[11px] font-medium tracking-[0.16em] text-white/55">
                    {app.subtitle}
                  </span>
                )}
                {app.statusBadge && (
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-emerald-200">
                    {app.statusBadge}
                  </span>
                )}
              </div>

              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-[1.75rem]">
                {app.name}
              </h3>
              <p className="mt-1 text-sm text-white/62">{app.tagline}</p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-7 text-white/74 sm:text-[0.95rem]">
            {app.description}
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-white/70">
            {app.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500/85"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {app.appStoreUrl ? (
              <a
                href={app.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-[#05070b] transition hover:bg-white/90"
              >
                <AppleGlyph />
                <span>{app.appStoreLabel ?? "App Store"}</span>
                <ArrowUpRight className="h-4 w-4 opacity-70" />
              </a>
            ) : (
              <span className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/75">
                <AppleGlyph />
                <span>App Store · Coming Soon</span>
              </span>
            )}

            {app.googlePlayUrl && (
              <a
                href={app.googlePlayUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-white/20 bg-white/[0.08] px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/[0.14]"
              >
                <GooglePlayGlyph />
                <span>Google Play</span>
                <ArrowUpRight className="h-4 w-4 opacity-70" />
              </a>
            )}
            {!app.googlePlayUrl && app.googlePlayComingSoon && (
              <span className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-white/75">
                <GooglePlayGlyph />
                <span>Google Play · Coming Soon</span>
              </span>
            )}

            {app.websiteUrl && (
              <a
                href={app.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white/85 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                <Globe className="h-4 w-4 text-white/65" />
                <span>{app.websiteLabel ?? "Website"}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            )}

            {app.supportUrl && (
              <a
                href={app.supportUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-white/85 transition hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
              >
                <LifeBuoy className="h-4 w-4 text-white/65" />
                <span>Support</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-white/48">
            <span className="inline-flex items-center gap-1.5 text-white/60">
              <Smartphone className="h-3.5 w-3.5" />
              {app.platforms.join(" · ")}
            </span>
            <span>App Store ID: {app.appStoreId}</span>
            {app.googlePlayId && <span>Google Play: {app.googlePlayId}</span>}
          </div>
        </div>

        {/* Screenshots */}
        <div className="min-w-0 lg:col-span-7">
          {app.screenshots.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-white/12 bg-gradient-to-br from-cyan-500/15 via-violet-500/10 to-fuchsia-500/15 p-10 text-center">
              <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-white/20 shadow-lg">
                <Image src={app.icon} alt={`${app.name} icon`} fill className="object-cover" />
              </div>
              <p className="mt-4 text-base font-medium text-white">{app.name} — {app.subtitle}</p>
              <p className="mt-1 max-w-sm text-xs text-white/65">{app.tagline}</p>
              {app.websiteUrl && (
                <a
                  href={app.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-xs font-semibold text-black hover:bg-white/90 transition"
                >
                  <span>Try Interactive Web Demo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          ) : isLandscape ? (
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => onSelectScreenshot(app, 0)}
                className="group relative block aspect-[900/414] w-full overflow-hidden rounded-2xl border border-white/12 bg-black/60 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Image
                  src={app.screenshots[0].src}
                  alt={app.screenshots[0].alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                />
              </button>

              <div className="grid grid-cols-2 gap-3">
                {app.screenshots.slice(1).map((shot, subIndex) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => onSelectScreenshot(app, subIndex + 1)}
                    className="group relative block aspect-[900/414] w-full overflow-hidden rounded-xl border border-white/12 bg-black/60 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      sizes="(max-width: 1024px) 50vw, 28vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.02]"
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="-mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
                {app.screenshots.map((shot, shotIndex) => (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => onSelectScreenshot(app, shotIndex)}
                    className="group relative block aspect-[414/900] w-[66%] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/12 bg-black/60 shadow-[0_14px_34px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 sm:w-full"
                  >
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      priority={isFeatured && shotIndex === 0}
                      sizes="(max-width: 640px) 66vw, (max-width: 1024px) 30vw, 18vw"
                      className="object-cover transition duration-500 group-hover:scale-[1.02]"
                    />
                  </button>
                ))}
              </div>
              <p className="mt-2 text-center text-[11px] tracking-wide text-white/40 sm:hidden">
                Swipe to browse screenshots · Tap to enlarge
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function SoftwareStudioContent() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openLightbox = useCallback((app: PublishedApp, shotIndex: number) => {
    setLightbox({
      appName: app.name,
      screenshots: app.screenshots,
      index: shotIndex,
      orientation: app.orientation,
    });
  }, []);

  const stepLightbox = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev) return null;
      const total = prev.screenshots.length;
      return {
        ...prev,
        index: (prev.index + delta + total) % total,
      };
    });
  }, []);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "ArrowLeft") stepLightbox(-1);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox, stepLightbox]);

  const currentShot = lightbox ? lightbox.screenshots[lightbox.index] : null;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-44 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.18),transparent_62%)]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.35em] text-white/60 sm:text-sm">
              Bamboos Division
            </p>

            <h1 className="text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl">
              Bamboos Software Studio
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/74 sm:text-xl">
              Independent mobile applications, creative software and interactive
              entertainment.
            </p>

            <div className="mt-9 flex flex-wrap gap-3.5">
              <a
                href="#published"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-sm font-medium uppercase tracking-[0.14em] transition hover:bg-blue-500"
              >
                Published Apps
              </a>
              <a
                href="#in-development"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium uppercase tracking-[0.14em] transition hover:bg-white/10"
              >
                In Development
              </a>
              <Link
                href="/software/app-development"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-blue-400/35 bg-blue-500/15 px-6 py-3 text-sm font-medium uppercase tracking-[0.14em] text-blue-100 transition hover:bg-blue-500/25"
              >
                <span>Custom App Development</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          {/* Quick-jump app pills */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="mt-12 border-t border-white/10 pt-6"
          >
            <div className="flex flex-wrap items-center gap-2">
              {PUBLISHED_APPS.map((app) => (
                <a
                  key={app.slug}
                  href={`#app-${app.slug}`}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                    app.featured
                      ? "border-blue-400/35 bg-blue-500/15 text-blue-100 hover:bg-blue-500/25"
                      : "border-white/10 bg-white/[0.03] text-white/70 hover:border-white/25 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  <span>{app.name}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured AURA Cinematic Spotlight */}
      <section
        aria-labelledby="aura-spotlight-title"
        className="relative overflow-hidden border-t border-white/10 bg-[#04060a] px-6 py-20 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16),rgba(99,102,241,0.10)_45%,transparent_72%)] blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Featured Flagship · AURA 3.0</span>
                </span>
                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/75">
                  AURA Live · Coming Soon
                </span>
              </div>

              <h2
                id="aura-spotlight-title"
                className="text-4xl font-bold leading-[1.03] tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                AI has a face now.
              </h2>

              <p className="mt-4 text-lg leading-7 text-white/80 sm:text-xl">
                Meet AURA. A new way to experience artificial intelligence.
              </p>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                Understand the world through your camera, reimagine spaces in
                real time, travel through time to 1520 or 2150, and preserve
                Living Memories privately — with face-to-face AURA Live video
                conversations rolling out soon.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="https://apps.apple.com/app/auraworld-ai-companion/id6785294588"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#05070b] transition hover:bg-white/90"
                >
                  <AppleGlyph />
                  <span>App Store</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </a>
                <a
                  href="https://play.google.com/store/apps/details?id=com.bamboos.aura"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-white/18 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.12]"
                >
                  <GooglePlayGlyph />
                  <span>Google Play</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </a>
                <a
                  href="https://auraworld.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-2.5 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/20"
                >
                  <Globe className="h-4 w-4" />
                  <span>auraworld.app</span>
                  <ArrowUpRight className="h-4 w-4 opacity-70" />
                </a>
              </div>
            </div>

            {/* Photorealistic iPad Pro & iPhone 17 Pro Max Mockups */}
            <div className="relative flex min-h-[420px] items-end justify-center lg:col-span-6 sm:min-h-[470px]">
              <div className="w-[74%] max-w-[360px] -translate-x-8 -translate-y-3 rounded-[24px] bg-gradient-to-br from-slate-500 via-slate-800 to-slate-950 p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.85)] ring-1 ring-white/20">
                <div className="relative aspect-[1512/2052] overflow-hidden rounded-[16px] bg-black">
                  <Image
                    src="/software/auraworld/ipad-02.jpg"
                    alt="AURA running on iPad Pro"
                    fill
                    sizes="(max-width: 1024px) 60vw, 360px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              <div className="absolute right-2 bottom-0 z-10 w-[48%] max-w-[230px] rounded-[38px] bg-gradient-to-br from-slate-400 via-slate-800 to-slate-950 p-2 shadow-[0_36px_96px_rgba(0,0,0,0.92)] ring-1 ring-white/25">
                <div className="relative aspect-[982/2182] overflow-hidden rounded-[30px] bg-black">
                  <div
                    aria-hidden="true"
                    className="absolute top-2.5 left-1/2 z-10 h-4 w-14 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10"
                  />
                  <Image
                    src="/software/auraworld/screen-1.jpg"
                    alt="AURA Live interface preview on iPhone 17 Pro Max"
                    fill
                    sizes="(max-width: 1024px) 42vw, 230px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Cinematic Product Film */}
          <div className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#080b12] shadow-[0_32px_90px_rgba(0,0,0,0.75)]">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster="/software/auraworld/aura-showcase-poster.jpg"
              aria-label="AURA 3.0 product showcase film"
              className="aspect-[1600/686] w-full object-cover"
            >
              <source
                src="/software/auraworld/aura-showcase.mp4"
                type="video/mp4"
              />
            </video>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#06090f]/90 px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-white/55">
              <span>AURA 3.0 · One camera. Infinite realities.</span>
              <span>Understand · Reimagine · Time Travel</span>
            </div>
          </div>
        </div>
      </section>

      {/* Published Applications */}
      <section
        id="published"
        className="border-t border-white/10 bg-[#06090f] px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-white/50">
                Available Now
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Published Applications
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/62">
              Original applications and games designed, engineered, and
              published in-house by Bamboos.
            </p>
          </div>

          <div className="mt-12 space-y-8">
            {PUBLISHED_APPS.map((app, index) => (
              <AppShowcaseCard
                key={app.slug}
                app={app}
                index={index}
                onSelectScreenshot={openLightbox}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Custom App Development */}
      <section
        id="custom-app-development"
        className="relative overflow-hidden border-t border-white/10 bg-[#05070b] px-6 py-20 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.12),transparent_60%)]"
        />
        <div className="relative z-10 mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.32em] text-blue-300/80">
                Commercial Engineering Service
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Custom App Development
              </h2>
              <p className="mt-4 text-base leading-7 text-white/74">
                We don&apos;t just build apps. We build products. From concept to
                App Store, our studio engineers native iOS, Android, AI-powered
                applications, and custom software for ambitious businesses and
                brands.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/software/app-development#inquiry"
                className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-blue-600 px-6 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white transition hover:bg-blue-500"
              >
                Discuss Your Project
              </Link>
              <Link
                href="/software/app-development"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white transition hover:bg-white/10"
              >
                <span>View Services & Pricing</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_TIERS.map((tier) => (
              <Link
                key={tier.id}
                href={`/software/app-development#${tier.id}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition hover:border-blue-400/35 hover:bg-white/[0.04]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-[0.18em] text-blue-300/85">
                      {tier.startingPrice}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-white/40 transition group-hover:text-white/85" />
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {tier.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-white/62">
                    {tier.summary}
                  </p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-white/10 pt-4 text-xs text-white/65">
                  {tier.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1 w-1 shrink-0 rounded-full bg-blue-400"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Link>
            ))}

            <div className="flex flex-col justify-between rounded-2xl border border-blue-400/25 bg-gradient-to-br from-blue-500/[0.12] via-white/[0.03] to-white/[0.015] p-6">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-blue-200">
                  Starting from €15,000
                </p>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  Independent thinking. Native engineering.
                </h3>
                <p className="mt-2 text-sm leading-6 text-white/70">
                  6–12 week indicative delivery for appropriately scoped
                  projects, with direct studio communication and full client
                  ownership of agreed deliverables.
                </p>
              </div>
              <Link
                href="/software/app-development"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-blue-200 transition hover:text-white"
              >
                <span>Explore Custom App Development</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* In Development */}
      <section
        id="in-development"
        className="border-t border-white/10 bg-[#05070b] px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.32em] text-white/50">
              Upcoming
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              In Development
            </h2>
            <p className="mt-3 text-sm leading-7 text-white/62">
              Projects currently being built in the studio. Not yet available
              for download.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {IN_DEVELOPMENT_PROJECTS.map((project, index) => (
              <motion.div
                key={project.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs uppercase tracking-[0.2em] text-white/45">
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-medium text-white/65">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full bg-amber-400/80"
                      />
                      In Development
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-white">
                    {project.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-white/65">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-6 py-10 text-sm text-white/58">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="font-semibold text-white">BAMBOOS</p>
            <p className="mt-2">info@bamboos.sk</p>

            <div className="mt-4 flex flex-wrap gap-4">
              <Link href="/" className="transition hover:text-white">
                Wind Services
              </Link>
              <Link href="/privacy" className="transition hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="transition hover:text-white">
                Terms of Service
              </Link>
            </div>
          </div>

          <div className="text-left md:text-right">
            <p>Bamboos s.r.o.</p>
            <p>Bajkalská 9/B, Bratislava</p>
            <p>IČO: 52340911</p>
            <p>DIČ: 2121022783</p>
          </div>
        </div>
      </footer>

      {/* Screenshot Lightbox */}
      <AnimatePresence>
        {lightbox && currentShot && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            role="dialog"
            aria-modal="true"
            aria-label={currentShot.alt}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close screenshot preview"
              className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white/85 transition hover:bg-white/15 hover:text-white sm:right-6 sm:top-6"
            >
              <X className="h-5 w-5" />
            </button>

            {lightbox.screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepLightbox(-1);
                  }}
                  aria-label="Previous screenshot"
                  className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white/85 transition hover:bg-white/15 hover:text-white sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    stepLightbox(1);
                  }}
                  aria-label="Next screenshot"
                  className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white/85 transition hover:bg-white/15 hover:text-white sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <motion.div
              key={currentShot.src}
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl ${
                lightbox.orientation === "landscape"
                  ? "aspect-[900/414] w-full max-w-5xl"
                  : "aspect-[414/900] h-[80vh] max-h-[820px] max-w-[88vw]"
              }`}
            >
              <Image
                src={currentShot.src}
                alt={currentShot.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </motion.div>

            <div className="pointer-events-none absolute bottom-5 left-1/2 max-w-[90vw] -translate-x-1/2 truncate rounded-full border border-white/15 bg-black/75 px-3.5 py-1 text-xs text-white/75">
              {lightbox.appName} · {lightbox.index + 1} /{" "}
              {lightbox.screenshots.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
