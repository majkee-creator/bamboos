"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { PUBLISHED_APPS, type PublishedApp } from "@/lib/software-catalog";
import {
  DEVELOPMENT_PROCESS_STEPS,
  PORTFOLIO_HIGHLIGHT_SLUGS,
  PROJECT_TYPE_OPTIONS,
  SERVICE_TIERS,
  STUDIO_PRINCIPLES,
  TECHNICAL_CAPABILITIES,
} from "@/lib/app-development-data";
import ProjectInquiryForm from "@/components/software/project-inquiry-form";

const TIER_TO_PROJECT_TYPE: Record<string, string> = {
  "native-ios": PROJECT_TYPE_OPTIONS[0],
  "native-android": PROJECT_TYPE_OPTIONS[1],
  "ios-android": PROJECT_TYPE_OPTIONS[2],
  "ai-powered": PROJECT_TYPE_OPTIONS[3],
  "enterprise-custom": PROJECT_TYPE_OPTIONS[4],
};

function PortfolioCard({ app }: { app: PublishedApp }) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.025] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition hover:border-white/20">
      <div>
        <div className="flex items-start gap-4">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-black shadow-lg">
            <Image
              src={app.icon}
              alt={`${app.name} app icon`}
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <span className="inline-block rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-white/65">
              {app.category}
            </span>
            <h3 className="mt-2 text-lg font-semibold leading-snug text-white">
              {app.name}
            </h3>
            <p className="mt-0.5 text-xs text-white/55">{app.tagline}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-white/70">
          {app.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-white/50">
          <span className="inline-flex items-center gap-1.5 text-white/65">
            <Smartphone className="h-3.5 w-3.5" />
            {app.platforms.join(" · ")}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
        {app.appStoreUrl ? (
          <a
            href={app.appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-medium text-[#05070b] transition hover:bg-white/90"
          >
            <span>App Store</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : (
          <span className="inline-flex items-center rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs text-white/70">
            App Store · Pending Release
          </span>
        )}

        {app.googlePlayUrl && (
          <a
            href={app.googlePlayUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-white/[0.12]"
          >
            <span>Google Play</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        )}

        {app.websiteUrl && (
          <a
            href={app.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.02] px-3 py-1.5 text-xs text-white/80 transition hover:border-white/25 hover:text-white"
          >
            <Globe className="h-3.5 w-3.5 text-white/55" />
            <span>{app.websiteLabel ?? "Website"}</span>
          </a>
        )}

        <Link
          href={`/software#app-${app.slug}`}
          className="ml-auto inline-flex items-center gap-1 text-xs text-blue-300 transition hover:text-white"
        >
          <span>Details</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </article>
  );
}

export default function AppDevelopmentContent() {
  const [selectedProjectType, setSelectedProjectType] = useState<string | undefined>(
    undefined
  );

  const highlightedApps = PORTFOLIO_HIGHLIGHT_SLUGS.map((slug) =>
    PUBLISHED_APPS.find((app) => app.slug === slug)
  ).filter((app): app is PublishedApp => Boolean(app));

  const otherVerifiedApps = PUBLISHED_APPS.filter(
    (app) =>
      !PORTFOLIO_HIGHLIGHT_SLUGS.includes(
        app.slug as (typeof PORTFOLIO_HIGHLIGHT_SLUGS)[number]
      )
  );

  function handleSelectTier(tierId: string) {
    const mapped = TIER_TO_PROJECT_TYPE[tierId];
    if (mapped) {
      setSelectedProjectType(mapped);
    }
    const el = document.getElementById("inquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-44 sm:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.2),transparent_62%)]"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-500/15 px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-blue-200">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Bamboos Software Studio · Custom App Development</span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.03] tracking-tight sm:text-6xl md:text-[4.25rem]">
              Your vision. Engineered into reality.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75 sm:text-xl">
              From concept to App Store. We design, develop and deliver premium
              mobile applications for ambitious businesses, entrepreneurs and
              established brands.
            </p>

            <div className="mt-7 inline-flex items-center gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-sm">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              <span className="font-semibold text-white">
                Starting from €15,000
              </span>
              <span className="text-white/45">·</span>
              <span className="text-white/65">
                6–12 week indicative delivery
              </span>
            </div>

            <div className="mt-9 flex flex-wrap gap-3.5">
              <a
                href="#inquiry"
                className="inline-flex min-h-[46px] items-center justify-center rounded-md bg-blue-600 px-7 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white transition hover:bg-blue-500"
              >
                Discuss Your Project
              </a>
              <Link
                href="/software#published"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium uppercase tracking-[0.14em] text-white transition hover:bg-white/10"
              >
                <span>Explore Our Products</span>
                <ArrowUpRight className="h-4 w-4 opacity-75" />
              </Link>
            </div>
          </motion.div>

          {/* Positioning Banner */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mt-14 grid gap-4 border-t border-white/10 pt-8 md:grid-cols-3"
          >
            <p className="text-sm font-medium text-white/85">
              We don&apos;t just build apps. We build products.
            </p>
            <p className="text-sm font-medium text-white/85">
              From the first idea to the final release.
            </p>
            <p className="text-sm font-medium text-white/85">
              Independent thinking. Native engineering. Exceptional execution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services & Pricing */}
      <section
        id="services-pricing"
        className="border-t border-white/10 bg-[#06090f] px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.32em] text-white/50">
                Services & Pricing
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Transparent Commercial Scope
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-white/62">
              All prices are indicative starting prices. Final quotations depend
              on project scope and complexity.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_TIERS.map((tier, index) => (
              <motion.article
                key={tier.id}
                id={tier.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.2) }}
                className={`scroll-mt-28 flex flex-col justify-between rounded-3xl border p-7 transition ${
                  tier.badge
                    ? "border-blue-400/35 bg-gradient-to-br from-blue-500/[0.1] via-white/[0.03] to-white/[0.015] shadow-[inset_0_1px_0_rgba(147,197,253,0.18)]"
                    : "border-white/10 bg-white/[0.025] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] hover:border-white/20"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
                      {tier.startingPrice}
                    </span>
                    {tier.badge && (
                      <span className="rounded-full border border-blue-400/30 bg-blue-500/15 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-blue-200">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-xl font-semibold text-white">
                    {tier.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-white/65">
                    {tier.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm text-white/78">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectTier(tier.id)}
                  className="mt-7 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-white transition hover:border-blue-400/45 hover:bg-blue-600 hover:text-white"
                >
                  <span>Request Quotation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.article>
            ))}

            {/* Scope Note Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#05070b] p-7">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-blue-300">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  Tailored Scope & Ownership
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/65">
                  Every engagement begins with a clear technical specification,
                  milestone schedule, and fixed or milestone-based quotation.
                  Upon completion, you retain full ownership of agreed
                  deliverables.
                </p>
              </div>
              <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-5 text-white/48">
                All prices are indicative starting prices. Final quotations
                depend on project scope and complexity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Capabilities */}
      <section
        id="capabilities"
        className="border-t border-white/10 bg-[#05070b] px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="text-xs uppercase tracking-[0.32em] text-white/50">
                Engineering Depth
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Technical Capabilities
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/65">
                Every capability we offer is backed by production software
                already engineered, shipped, and maintained inside our own
                studio.
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-8">
              {TECHNICAL_CAPABILITIES.map((capability) => (
                <div
                  key={capability}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3.5 text-sm text-white/82"
                >
                  <Cpu className="h-4 w-4 shrink-0 text-blue-400" />
                  <span>{capability}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Real Products. Real Experience. */}
      <section
        id="portfolio"
        className="border-t border-white/10 bg-[#06090f] px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.32em] text-white/50">
                In-House Track Record
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Real products. Real experience.
              </h2>
              <p className="mt-3 text-sm leading-7 text-white/65">
                The applications below are our own independently developed
                Bamboos Software Studio products—not commissioned client
                projects. They demonstrate the exact engineering standards we
                bring to every custom build.
              </p>
            </div>

            <Link
              href="/software#published"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-blue-300 transition hover:text-white"
            >
              <span>Full Software Studio Catalog</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {highlightedApps.map((app) => (
              <PortfolioCard key={app.slug} app={app} />
            ))}
          </div>

          {otherVerifiedApps.length > 0 && (
            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <p className="text-xs font-medium uppercase tracking-[0.22em] text-white/50">
                Additional Verified Bamboos Products
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {otherVerifiedApps.map((app) => (
                  <Link
                    key={app.slug}
                    href={`/software#app-${app.slug}`}
                    className="group flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 p-3.5 transition hover:border-white/25 hover:bg-white/[0.04]"
                  >
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black">
                      <Image
                        src={app.icon}
                        alt={`${app.name} icon`}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white group-hover:text-blue-200">
                        {app.name}
                      </p>
                      <p className="truncate text-xs text-white/50">
                        {app.category}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Development Process & Studio Standards */}
      <section
        id="process"
        className="border-t border-white/10 bg-[#05070b] px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.32em] text-white/50">
                How We Deliver
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Development Process
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs text-white/75">
              <Clock className="h-3.5 w-3.5 text-blue-400" />
              <span>Indicative delivery: 6–12 weeks</span>
            </div>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-5">
            {DEVELOPMENT_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.025] p-5"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-blue-400">
                  {item.step}
                </span>
                <h3 className="mt-3 text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-xs leading-6 text-white/62">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid gap-4 rounded-2xl border border-blue-400/20 bg-blue-500/[0.06] p-6 sm:grid-cols-2 sm:items-center">
            <div className="flex items-start gap-3">
              <Layers className="mt-0.5 h-5 w-5 shrink-0 text-blue-300" />
              <p className="text-sm leading-6 text-white/80">
                Indicative delivery timeline: <strong>6–12 weeks</strong> for
                appropriately scoped projects. Complex projects are quoted
                individually.
              </p>
            </div>
            <p className="text-sm leading-6 text-white/70 sm:border-l sm:border-white/10 sm:pl-6">
              Optional ongoing maintenance and support agreements are available
              for OS updates, store compliance, monitoring, and post-launch
              iterations.
            </p>
          </div>

          {/* Studio Principles */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STUDIO_PRINCIPLES.map((principle) => (
              <div
                key={principle.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-5"
              >
                <h3 className="text-sm font-semibold text-white">
                  {principle.title}
                </h3>
                <p className="mt-2 text-xs leading-6 text-white/62">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Inquiry Form */}
      <section
        id="inquiry"
        className="scroll-mt-24 border-t border-white/10 bg-[#06090f] px-6 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.32em] text-blue-300/80">
                Start a Conversation
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Discuss Your Project
              </h2>
              <p className="mt-4 text-sm leading-7 text-white/70">
                Share your product goals, target platforms, and timeline. Every
                inquiry is reviewed directly by our studio team in Bratislava.
              </p>

              <div className="mt-8 space-y-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-sm text-white/72">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                    Studio Contact
                  </p>
                  <p className="mt-1 font-medium text-white">info@bamboos.sk</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                    Location
                  </p>
                  <p className="mt-1">
                    Bamboos s.r.o. · Bratislava, Slovakia · Serving Europe &amp;
                    International Clients
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                    Typical Engagement
                  </p>
                  <p className="mt-1">
                    Starting from €15,000 · Direct studio engineering · Client
                    ownership of agreed deliverables
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ProjectInquiryForm
                key={selectedProjectType ?? "default"}
                initialProjectType={selectedProjectType}
              />
            </div>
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
              <Link href="/software" className="transition hover:text-white">
                Software Studio
              </Link>
              <Link href="/" className="transition hover:text-white">
                Wind Services
              </Link>
              <Link href="/privacy" className="transition hover:text-white">
                Privacy Policy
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
    </>
  );
}
