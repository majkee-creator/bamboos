export type PublishedApp = {
  slug: string;
  name: string;
  subtitle?: string;
  featured?: boolean;
  category: string;
  tagline: string;
  description: string;
  highlights: string[];
  platforms: string[];
  icon: string;
  orientation: "landscape" | "portrait";
  screenshots: {
    src: string;
    alt: string;
  }[];
  appStoreUrl: string;
  appStoreId: string;
  appStoreLabel?: string;
  statusBadge?: string;
  googlePlayUrl?: string;
  googlePlayId?: string;
  googlePlayComingSoon?: boolean;
  websiteUrl?: string;
  websiteLabel?: string;
  supportUrl?: string;
};

export type InDevelopmentProject = {
  name: string;
  category: string;
  description: string;
};

export const PUBLISHED_APPS: PublishedApp[] = [
  {
    slug: "auraworld",
    name: "AURA: AI Reality Camera",
    featured: true,
    statusBadge: "AURA 3.0",
    category: "Photography",
    tagline: "AI has a face now. Meet AURA.",
    description:
      "A new way to experience artificial intelligence through your camera. Understand the world in real time, reimagine interiors and architecture, travel through time (1520 & 2150), and preserve Living Memories in a private Face ID-protected diary — with face-to-face AURA Live video conversations coming soon.",
    highlights: [
      "Understand, Reimagine (Before & After), Time Travel & My World Living Memories — Available Now",
      "AURA Live — Face-to-face real-time AI video companion (Coming Soon, awaiting Nuance API activation)",
      "Native 4K Camera & private on-device 9:16 video export on iOS, iPadOS & Android",
    ],
    platforms: ["iOS", "iPadOS", "Android"],
    icon: "/software/auraworld/icon.jpg",
    orientation: "portrait",
    screenshots: [
      {
        src: "/software/auraworld/screen-1.jpg",
        alt: "AURA Live face-to-face AI video companion preview on iPhone",
      },
      {
        src: "/software/auraworld/screen-understand.jpg",
        alt: "AURA Understand identifying Amalfi coastal architecture",
      },
      {
        src: "/software/auraworld/screen-2.jpg",
        alt: "AURA Reimagine Before and After Japanese Sanctuary interior",
      },
      {
        src: "/software/auraworld/screen-3.jpg",
        alt: "AURA Time Travel 1520 historical AI reconstruction",
      },
      {
        src: "/software/auraworld/screen-memories.jpg",
        alt: "AURA My World Living Memories Face ID protected visual diary",
      },
    ],
    appStoreUrl: "https://apps.apple.com/app/auraworld-ai-companion/id6785294588",
    appStoreId: "6785294588",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.bamboos.aura",
    googlePlayId: "com.bamboos.aura",
    websiteUrl: "https://auraworld.app",
    websiteLabel: "auraworld.app",
    supportUrl: "https://auraworld.app/support.html",
  },
  {
    slug: "now",
    name: "NOW – Meet Your Friends",
    category: "Social Networking",
    tagline: "Less planning. More living. The best time is NOW.",
    description:
      "A real-life social networking app designed to bring friends together spontaneously. Organize friendships into customizable Private Circles, control live location and availability on your own terms, and connect through messaging, voice, and video calls.",
    highlights: [
      "Customizable Private Circles with per-circle location and availability controls",
      "Live friend map with privacy-first visibility and Ghost Mode",
      "Messaging, spontaneous meetups, voice, and video calls across iOS and Android",
    ],
    platforms: ["iOS", "iPadOS", "Android"],
    icon: "/software/now/icon.jpg",
    orientation: "portrait",
    screenshots: [
      {
        src: "/software/now/screen-1.jpg",
        alt: "NOW – Meet Your Friends live friend map and availability screenshot",
      },
      {
        src: "/software/now/screen-2.jpg",
        alt: "NOW – Meet Your Friends Private Circles controls screenshot",
      },
      {
        src: "/software/now/screen-3.jpg",
        alt: "NOW – Meet Your Friends spontaneous meetups and messaging screenshot",
      },
    ],
    appStoreUrl: "https://apps.apple.com/app/now-meet-your-friends/id6839253524",
    appStoreId: "6839253524",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=now.nowapp.app",
    googlePlayId: "now.nowapp.app",
    websiteUrl: "https://nowapp.now",
    websiteLabel: "nowapp.now",
  },
  {
    slug: "bw-camera",
    name: "B&W Camera",
    subtitle: "SHOOTBW",
    category: "Photography & Video",
    tagline: "Dedicated black-and-white photography and 4K video",
    description:
      "See your shot in black and white before you take it. Built for photographers and filmmakers on iOS and Android, B&W Camera pairs a fluid live monochrome viewfinder with optical contrast filters, classic film stocks, high-resolution stills, 4K 60 fps video, and monochrome time-lapse.",
    highlights: [
      "Live monochrome viewfinder with smooth real-time GPU preview",
      "Photo, 4K 60 fps video, and monochrome time-lapse capture modes",
      "Optical spectral contrast filters and classic silver-halide film stocks",
    ],
    platforms: ["iOS", "Android"],
    icon: "/software/bw-camera/icon.jpg",
    orientation: "portrait",
    screenshots: [
      {
        src: "/software/bw-camera/screen-1.jpg",
        alt: "B&W Camera live monochrome viewfinder screenshot",
      },
      {
        src: "/software/bw-camera/screen-2.jpg",
        alt: "B&W Camera film stocks and optical filters screenshot",
      },
      {
        src: "/software/bw-camera/screen-3.jpg",
        alt: "B&W Camera black-and-white capture controls screenshot",
      },
    ],
    appStoreUrl: "https://apps.apple.com/app/b-w-camera/id6809041972",
    appStoreId: "6809041972",
    googlePlayUrl:
      "https://play.google.com/store/apps/details?id=app.shootbw.camera",
    googlePlayId: "app.shootbw.camera",
    websiteUrl: "https://www.shootbw.app",
    websiteLabel: "shootbw.app",
  },
  {
    slug: "empires",
    name: "EMPIRES: Dawn of Civilization",
    category: "Strategy Game",
    tagline: "Premium civilization-building strategy game",
    description:
      "Start with a single settler in an unexplored medieval world. Build settlements and castles, manage resources, sail across uncharted oceans, and expand your kingdom in an offline-first simulation built for iPhone and iPad.",
    highlights: [
      "Offline-first real-time medieval strategy simulation",
      "Settlement construction, resource economy, and maritime exploration",
      "Designed for iPhone and iPad",
    ],
    platforms: ["iOS", "iPadOS"],
    icon: "/software/empires/icon.jpg",
    orientation: "landscape",
    screenshots: [
      {
        src: "/software/empires/screen-1.jpg",
        alt: "EMPIRES: Dawn of Civilization kingdom overview screenshot",
      },
      {
        src: "/software/empires/screen-2.jpg",
        alt: "EMPIRES: Dawn of Civilization settlement building screenshot",
      },
      {
        src: "/software/empires/screen-3.jpg",
        alt: "EMPIRES: Dawn of Civilization world exploration screenshot",
      },
    ],
    appStoreUrl:
      "https://apps.apple.com/app/empires-dawn-of-civilization/id6829475045",
    appStoreId: "6829475045",
    websiteUrl: "https://www.empires-app.com",
    websiteLabel: "Website",
  },
  {
    slug: "wildswitch",
    name: "WildSwitch",
    category: "Multiplayer Game",
    tagline: "Fast-paced animal chase and rescue arenas",
    description:
      "Choose from eight forest animals—including bears, wolves, foxes, wild boars, deer, and moose—and jump into solo AI matches or online multiplayer arenas built around chases, captures, and teammate rescues.",
    highlights: [
      "Solo practice against AI opponents or live online multiplayer matches",
      "8 playable forest animals with interactive 3D selection",
      "4 distinct wildlife arenas focused on chase, capture, and rescue teamwork",
    ],
    platforms: ["iOS", "iPadOS"],
    icon: "/software/wildswitch/icon.jpg",
    orientation: "landscape",
    screenshots: [
      {
        src: "/software/wildswitch/screen-1.jpg",
        alt: "WildSwitch wildlife arena gameplay screenshot",
      },
      {
        src: "/software/wildswitch/screen-2.jpg",
        alt: "WildSwitch playable forest animals screenshot",
      },
      {
        src: "/software/wildswitch/screen-3.jpg",
        alt: "WildSwitch multiplayer chase and rescue action screenshot",
      },
    ],
    appStoreUrl: "https://apps.apple.com/app/wildswitch/id6832195230",
    appStoreId: "6832195230",
    supportUrl: "https://www.bamboos.sk/wildswitch/support",
  },
  {
    slug: "meetbrief",
    name: "MeetBrief",
    category: "Productivity",
    tagline: "AI-powered meeting recording and summaries",
    description:
      "Turn spoken conversations into structured, actionable meeting briefs. Record meetings on iOS and automatically distill discussions into clear summaries, key decisions, and follow-up items.",
    highlights: [
      "One-tap meeting audio recording and transcription",
      "Structured AI summaries with key decisions and action items",
      "Built for iPhone and iPad workflows",
    ],
    platforms: ["iOS", "iPadOS"],
    icon: "/software/meetbrief/icon.jpg",
    orientation: "portrait",
    screenshots: [
      {
        src: "/software/meetbrief/screen-1.jpg",
        alt: "MeetBrief meeting summary interface screenshot",
      },
      {
        src: "/software/meetbrief/screen-2.jpg",
        alt: "MeetBrief live recording view screenshot",
      },
      {
        src: "/software/meetbrief/screen-3.jpg",
        alt: "MeetBrief structured notes and action items screenshot",
      },
    ],
    appStoreUrl:
      "https://apps.apple.com/app/meetbrief-ai-meeting-notes/id6782604191",
    appStoreId: "6782604191",
    websiteUrl: "https://www.getmeetbrief.app",
    websiteLabel: "Website",
  },
  {
    slug: "offshore-fly",
    name: "Offshore Fly",
    category: "Aviation & Weather",
    tagline: "Professional drone flight decision-support application",
    description:
      "Operational weather intelligence and flight decision support tailored for offshore drone pilots and marine UAV operations. Evaluate wind profiles, sea state, and mission readiness before every launch.",
    highlights: [
      "Marine and offshore wind condition assessment",
      "Mission-focused flight decision support for UAV pilots",
      "Built for iPhone and iPad field operations",
    ],
    platforms: ["iOS", "iPadOS"],
    icon: "/software/offshore-fly/icon.jpg",
    orientation: "portrait",
    screenshots: [
      {
        src: "/software/offshore-fly/screen-1.jpg",
        alt: "Offshore Fly flight weather dashboard screenshot",
      },
      {
        src: "/software/offshore-fly/screen-2.jpg",
        alt: "Offshore Fly wind and operational metrics screenshot",
      },
      {
        src: "/software/offshore-fly/screen-3.jpg",
        alt: "Offshore Fly mission decision support screenshot",
      },
    ],
    appStoreUrl:
      "https://apps.apple.com/app/offshorefly-drone-weather/id6790969834",
    appStoreId: "6790969834",
    websiteUrl: "https://offshorefly.app",
    websiteLabel: "Website",
  },
  {
    slug: "glow",
    name: "GLOW",
    subtitle: "Make someone's day.",
    category: "Social & Digital Gifting",
    tagline: "Beautiful digital gifts. Real emotions.",
    description:
      "A universal digital gifting platform for sending personalized animated gifts, heartfelt messages, and neon doodles to friends or anyone via private shareable links — no app installation required to unwrap.",
    highlights: [
      "10 handcrafted procedural animated gifts with custom sound and haptics",
      "Shareable private gift links viewable in any mobile or desktop browser",
      "Friends-only direct gifting, QR discovery, and instant link revocation",
    ],
    platforms: ["iOS", "Web"],
    icon: "/software/glow/icon.png",
    orientation: "portrait",
    screenshots: [],
    appStoreUrl: "https://apps.apple.com/app/id6778306921",
    appStoreId: "6778306921",
    websiteUrl: "https://glow.bamboos.sk",
    websiteLabel: "Website",
    supportUrl: "https://glow.bamboos.sk/support",
  },
  {
    slug: "legacy",
    name: "LEGACY — Preserve Your Life",
    subtitle: "Founder's Edition",
    category: "Private Vault & Heritage",
    tagline: "Your life. Your memories. Your legacy.",
    description:
      "An ultra-premium private digital vault, personal life archive, family heritage system, and owner-controlled Trusted Access sanctuary for iPhone, iPad, and Mac. One-time purchase with zero subscriptions.",
    highlights: [
      "Local-first AES-256-GCM encrypted vault for real estate, watches, fine art, and legal records",
      "Interactive My Life autobiography, multi-generation Family Heritage, and sealed Time Capsules",
      "Offline Recovery Kit, portable .legacyarchive backups, and granular Trusted Access packages",
    ],
    platforms: ["iOS", "iPadOS", "macOS"],
    icon: "/software/legacy/icon.png",
    orientation: "portrait",
    screenshots: [],
    appStoreUrl:
      "https://apps.apple.com/app/legacy-preserve-your-life/id6846411209",
    appStoreId: "6846411209",
    appStoreLabel: "Download on the App Store",
    statusBadge: "Available Now",
    websiteUrl: "https://legacy.bamboos.sk",
    websiteLabel: "legacy.bamboos.sk",
    supportUrl: "https://legacy.bamboos.sk/support",
  },
];

export const IN_DEVELOPMENT_PROJECTS: InDevelopmentProject[] = [
  {
    name: "ABYSS",
    category: "Exploration Game",
    description: "Underwater exploration game.",
  },
  {
    name: "AURA Guardian",
    category: "Family & Safety",
    description: "Family baby monitoring application.",
  },
];
