export type ServiceTier = {
  id: string;
  title: string;
  startingPrice: string;
  badge?: string;
  summary: string;
  features: string[];
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export type StudioPrinciple = {
  title: string;
  description: string;
};

export const SERVICE_TIERS: ServiceTier[] = [
  {
    id: "native-ios",
    title: "Native iOS Development",
    startingPrice: "From €15,000",
    summary:
      "Precision-engineered Apple ecosystem applications built for speed, fluidity, and App Store longevity.",
    features: [
      "Swift and SwiftUI",
      "iPhone, iPad and Apple Watch",
      "Native performance",
      "App Store publishing",
    ],
  },
  {
    id: "native-android",
    title: "Native Android Development",
    startingPrice: "From €15,000",
    summary:
      "Modern, responsive Android applications crafted with Google's latest native architecture and tooling.",
    features: [
      "Kotlin and Jetpack Compose",
      "Native Android architecture",
      "Google Play publishing",
    ],
  },
  {
    id: "ios-android",
    title: "iOS + Android Development",
    startingPrice: "From €25,000",
    badge: "Complete Ecosystem",
    summary:
      "Unified native experiences across both major mobile platforms backed by a single cohesive backend.",
    features: [
      "Complete mobile ecosystem",
      "Consistent user experience",
      "Shared backend infrastructure",
    ],
  },
  {
    id: "ai-powered",
    title: "AI-Powered Applications",
    startingPrice: "From €20,000",
    summary:
      "Practical, production-grade artificial intelligence integrated cleanly into native mobile and cloud workflows.",
    features: [
      "AI assistants",
      "Image generation and processing",
      "Speech recognition and transcription",
      "Intelligent automation",
      "Custom AI integrations",
    ],
  },
  {
    id: "enterprise-custom",
    title: "Enterprise & Custom Software",
    startingPrice: "From €35,000",
    summary:
      "End-to-end software platforms engineered for demanding operational, real-time, and commercial requirements.",
    features: [
      "Scalable backend architecture",
      "Real-time communication",
      "Geolocation and mapping",
      "Secure authentication",
      "Payment infrastructure",
      "Cloud integration",
    ],
  },
];

export const TECHNICAL_CAPABILITIES: string[] = [
  "Native iOS and Android engineering",
  "Artificial intelligence integration",
  "Real-time messaging and video communication",
  "GPS, live location and navigation",
  "Professional photography and video processing",
  "Multiplayer game development",
  "Backend and database architecture",
  "Payment and subscription systems",
  "Multilingual applications",
  "Privacy-focused software architecture",
  "App Store and Google Play publishing",
];

export const DEVELOPMENT_PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "We define product scope, user flows, technical feasibility, platform priorities, and commercial milestones before writing a single line of code.",
  },
  {
    step: "02",
    title: "Product Design & Architecture",
    description:
      "Interface design, interaction systems, data models, and native application architecture are shaped together for clarity and long-term maintainability.",
  },
  {
    step: "03",
    title: "Engineering & Development",
    description:
      "Iterative native engineering in Swift, SwiftUI, Kotlin, Jetpack Compose, and cloud infrastructure with transparent progress reviews.",
  },
  {
    step: "04",
    title: "Testing & Quality Assurance",
    description:
      "Device-level verification across target iOS and Android hardware, performance profiling, security checks, and store compliance preparation.",
  },
  {
    step: "05",
    title: "Launch & Ongoing Support",
    description:
      "App Store and Google Play submission, production monitoring, and optional ongoing maintenance and feature evolution agreements.",
  },
];

export const STUDIO_PRINCIPLES: StudioPrinciple[] = [
  {
    title: "Direct Communication",
    description:
      "You work directly with the studio principals and engineers building your product—never filtered through layers of account managers.",
  },
  {
    title: "Transparent Pricing",
    description:
      "Clear indicative starting tiers and scoped quotations tied to concrete deliverables, with no hidden agency retainers.",
  },
  {
    title: "Client Ownership",
    description:
      "Full client ownership of agreed deliverables, source code, and intellectual property upon completion.",
  },
  {
    title: "Native Engineering Standards",
    description:
      "We apply the same architectural discipline, privacy-first thinking, and store-readiness standards we use on our own products.",
  },
];

export const PORTFOLIO_HIGHLIGHT_SLUGS = [
  "now",
  "bw-camera",
  "auraworld",
  "meetbrief",
  "legacy",
] as const;

export const PROJECT_TYPE_OPTIONS = [
  "Native iOS Development (From €15,000)",
  "Native Android Development (From €15,000)",
  "iOS + Android Development (From €25,000)",
  "AI-Powered Application (From €20,000)",
  "Enterprise & Custom Software (From €35,000)",
] as const;

export const TARGET_PLATFORM_OPTIONS = [
  "iOS (iPhone / iPad / Apple Watch)",
  "Android",
  "iOS + Android",
  "iOS / iPadOS / macOS",
  "Mobile + Web / Cloud Backend",
] as const;

export const BUDGET_OPTIONS = [
  "€15,000–€25,000",
  "€25,000–€50,000",
  "€50,000–€100,000",
  "€100,000+",
] as const;
