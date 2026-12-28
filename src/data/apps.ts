export interface AppActionLink {
  label: string;
  href: string;
  variant: 'primary' | 'secondary' | 'ghost';
  external?: boolean;
}

export interface AppFeature {
  title: string;
  summary: string;
}

export interface AppScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface AppItem {
  slug: string;
  name: string;
  subtitle: string;
  spark: string;
  shortStatus: string;
  workbenchBlurb: string;
  status: string;
  version?: string;
  platform: string;
  accent: string;
  accentDark: string;
  accentSoft: string;
  logo: string;
  summary: string;
  whyIBuiltIt: string;
  highlights: string[];
  features: AppFeature[];
  architecture: {
    overview: string;
    stack: string[];
    pillars: { label: string; detail: string }[];
  };
  screenshots?: AppScreenshot[];
  useInteractiveMockup?: boolean;
  links: AppActionLink[];
}

export const APPS: AppItem[] = [
  {
    slug: 'bloom-bump',
    name: 'Bloom & Bump',
    subtitle: 'Gentle pregnancy care, shared with your circle.',
    spark: 'Built for a friend',
    shortStatus: 'Closed Beta',
    workbenchBlurb:
      'Started when a friend struggled to track daily pregnancy hydration, nutrition, and movement without noisy trackers — now a calm wellness companion with a private family circle.',
    status: 'Android Closed Beta',
    version: 'v3.9.8',
    platform: 'Android',
    accent: '#D96B4F',
    accentDark: '#ED8F75',
    accentSoft: 'rgba(217, 107, 79, 0.12)',
    logo: '/images/apps/bloom-bump/logo.png',
    summary:
      'A calm, week-by-week pregnancy wellness companion with customizable Daily Nourish goals, automatic phone step tracking, smart tablet reminders, Bedtime Wind-Down recaps, and an invite-only Bloom Circle for loved ones.',
    whyIBuiltIt:
      'I built Bloom & Bump after a friend shared how hard it was to keep up with her everyday pregnancy goals — staying hydrated, hitting nutrition targets, and keeping up with gentle movement — without feeling overwhelmed by noisy trackers or calorie spreadsheets. I wanted it to feel warm, calm, and quietly encouraging, while letting her partner and family cheer her on in a private circle.',
    highlights: [
      '39 Weekly Milestones & Bedtime Wind-Down',
      '1-Tap Daily Nourish (Veg & All food ideas)',
      'Invite-Only Bloom Circle for Partner & Family',
    ],
    features: [
      {
        title: 'Today & Baby Milestones',
        summary:
          'See baby’s weekly fruit-size milestone, four calm visual wellness rings, and 1-tap logging for water cups, vitamins, and baby kicks the moment you open the app.',
      },
      {
        title: 'Customizable Daily Nourish',
        summary:
          'No food weighing or calorie guilt — tap simple daily serving circles for Protein, Iron-Rich, Calcium, Fruits & Greens, Healthy Fats, or custom home goals like Soaked Almonds, with Veg & All everyday food ideas.',
      },
      {
        title: 'Automatic Steps & Smart Chimes',
        summary:
          'Your phone’s hardware step sensor counts gentle walks automatically while locked, and tablet reminders let you tap Mark Taken or Snooze straight from the notification.',
      },
      {
        title: 'Our Bloom Circle',
        summary:
          'Invite your partner or close family with a private code so they can celebrate Today’s Wins, send warm 1-tap cheers, and see thoughtful snack ideas — never a public feed.',
      },
    ],
    architecture: {
      overview:
        'Designed around calm offline reliability and strict personal privacy: local sensors and reminders work without a signal, sharing is invite-only by default, and users retain permanent one-tap deletion over all logs and circles.',
      stack: ['Android', 'Hardware Step Sensor', 'Offline Local Reminders', 'Google Sign-In Sync', 'Invite-Only Circle'],
      pillars: [
        {
          label: 'Invite-Only by Default',
          detail:
            'Profiles are never searchable or discoverable. Loved ones join strictly through a private circle code, and access or Today’s Wins sharing can be paused anytime.',
        },
        {
          label: 'Dual Perspectives, One Rhythm',
          detail:
            'Adapts seamlessly from Mom’s daytime logging to a serene Bedtime Wind-Down after 7:00 PM, alongside a tailored Partner view focused on encouragement.',
        },
        {
          label: 'Zero-Friction Ownership',
          detail:
            'Wellness logs are never sold or shared with ad networks, backed by plain-language privacy controls and permanent in-app account and circle deletion.',
        },
      ],
    },
    screenshots: [
      {
        src: '/images/apps/bloom-bump/shot-today.webp',
        alt: 'Bloom & Bump Today screen showing weekly baby milestone and daily rings',
        caption: 'Today & Baby — calm daily harmony at a glance',
      },
      {
        src: '/images/apps/bloom-bump/shot-nourish.webp',
        alt: 'Bloom & Bump Daily Nourish serving circles screen',
        caption: 'Daily Nourish — simple serving circles built for real meals',
      },
    ],
    links: [
      {
        label: 'Visit Bloom & Bump Website',
        href: 'https://bloom-bump.web.app/',
        variant: 'primary',
        external: true,
      },
      {
        label: 'Join Android Beta',
        href: 'https://bloom-bump.web.app/#join-beta',
        variant: 'secondary',
        external: true,
      },
      {
        label: 'User Manual (PDF)',
        href: 'https://bloom-bump.web.app/Bloom_and_Bump_User_Manual_v3.9.8.pdf',
        variant: 'ghost',
        external: true,
      },
      {
        label: 'Privacy Policy',
        href: 'https://bloom-bump.web.app/privacy.html',
        variant: 'ghost',
        external: true,
      },
    ],
  },
  {
    slug: 'wanderers-ledger',
    name: "Wanderer's Ledger",
    subtitle: 'Every mile, every stamp, every memory — kept offline.',
    spark: 'Born from my travels',
    shortStatus: 'Early Access',
    workbenchBlurb:
      'Built when tracking trip spends and physical receipts kept interrupting the joy of traveling — evolved into an offline travelogue with a Scratch-Map and on-device AI.',
    status: 'Android Early Access',
    version: 'v0.15',
    platform: 'Android',
    accent: '#C07B3A',
    accentDark: '#E6A259',
    accentSoft: 'rgba(192, 123, 58, 0.13)',
    logo: '/images/apps/wanderers-ledger/logo.png',
    summary:
      'An offline-first pocket travelogue in Sunlit Light and Midnight Dark Mode — combining an Offline Vector Scratch-Map, Ask My Ledger 2.0 on-device AI, Plan & Smart Packing, biometric Travel Vault, road trip telemetry, Pocket FX, and spend-free Wanderer’s Wrapped.',
    whyIBuiltIt:
      'I built Wanderer’s Ledger while traveling and realizing how frustrating it was to track trip spends across currencies and hold onto crumpled physical receipts — all while trying to preserve the joy of the trip itself. I wanted a single offline travel journal that keeps receipts neatly tucked away in the ledger while letting the memories, maps, and stamps shine.',
    highlights: [
      'Offline Vector Scratch-Map (174 countries & 5,333 airports)',
      'Ask My Ledger 2.0 (11 local tools + on-device Gemini Nano 4)',
      'Biometric Travel Vault, Pocket FX & 4×2 Home Widget',
    ],
    features: [
      {
        title: 'Ask My Ledger 2.0 (100% On-Device AI)',
        summary:
          'Pairs 11 local ledger tools with Android AICore (Gemini Nano 4) and an instant deterministic offline engine on every phone — compare trips side-by-side, check packing lists, or log expenses directly in chat.',
      },
      {
        title: 'Offline Vector Scratch-Map & Passport',
        summary:
          '174 countries and 5,333 bundled airports with geodesic flight arcs, ink-stamped passport pages, Earth-orbit milestones, and a Loyalty Miles Vault — all working smoothly in airplane mode.',
      },
      {
        title: 'Smart Receipt & Boarding Pass Scanner',
        summary:
          'On-device Google ML Kit OCR extracts merchants, totals, and foreign currencies from restaurant bills and hotel confirmations, while 2D barcode scanning parses IATA BCBP boarding passes offline.',
      },
      {
        title: 'Clean Memories vs. Tucked-Away Receipts',
        summary:
          'Keep Polaroid photos and trip stories completely free of receipt clutter, lock visa PDFs inside a biometric Travel Vault, and export spend-free Wanderer’s Wrapped stories for family.',
      },
    ],
    architecture: {
      overview:
        'Built offline-first in TypeScript and React Native / Expo with a local SQLite core, on-device ML Kit OCR, bundled geospatial and aviation tables, Android AICore local inference, and optional private backup to your own Google Drive.',
      stack: ['TypeScript', 'React Native / Expo', 'Local SQLite', 'Android AICore (Gemini Nano)', 'Google ML Kit OCR', 'Google Drive Backup'],
      pillars: [
        {
          label: 'Zero Third-Party Servers ($0/month)',
          detail:
            'Every trip, receipt, visa document, and memory lives locally on your device in SQLite, syncing only to your personal Google Drive app folder when you choose.',
        },
        {
          label: 'Airplane-Mode Native',
          detail:
            'Vector Scratch-Map tiles, IATA boarding pass parsing, Haversine flight math, Pocket FX rates, and local AI queries work reliably at 35,000 feet.',
        },
        {
          label: 'Sunlit & Midnight Craft',
          detail:
            'Thoughtful destination-aware postcard banners, a 4×2 Android Today Mode widget, and crisp separation between private finances and shareable keepsake stories.',
        },
      ],
    },
    screenshots: [
      {
        src: '/images/apps/wanderers-ledger/screen-ask-ai.webp',
        alt: "Wanderer's Ledger Ask My Ledger 2.0 on-device AI comparing two trips and logging an expense",
        caption: 'Ask My Ledger 2.0 — 11 private on-device AI tools',
      },
      {
        src: '/images/apps/wanderers-ledger/screen-trips-dark.webp',
        alt: "Wanderer's Ledger Trips Hub in Midnight Dark Mode",
        caption: 'Trips Hub — crafted for Sunlit Light & Midnight Dark Mode',
      },
    ],
    links: [
      {
        label: "Visit Wanderer's Ledger Website",
        href: 'https://wanderers-ledger.web.app/',
        variant: 'primary',
        external: true,
      },
      {
        label: 'Apply for Early Access',
        href: 'https://wanderers-ledger.web.app/#early-access',
        variant: 'secondary',
        external: true,
      },
      {
        label: 'User Manual (PDF)',
        href: 'https://wanderers-ledger.web.app/Wanderers_Ledger_User_Manual_v0.15.0.pdf',
        variant: 'ghost',
        external: true,
      },
      {
        label: 'Privacy Policy',
        href: 'https://wanderers-ledger.web.app/privacy.html',
        variant: 'ghost',
        external: true,
      },
    ],
  },
  {
    slug: 'securopass',
    name: 'SecuroPass',
    subtitle: 'Passwords that stay yours.',
    spark: 'Built for my wife',
    shortStatus: 'Open Source',
    workbenchBlurb:
      'Born when my wife wanted an offline-first password manager with fingerprint unlock, no master password to memorize, and opaque personal Drive backups — open-sourced under GPL-3.0.',
    status: 'Open Source · GPL-3.0',
    version: 'Android 9+',
    platform: 'Android (Kotlin)',
    accent: '#0F4C45',
    accentDark: '#5EC2B2',
    accentSoft: 'rgba(15, 76, 69, 0.12)',
    logo: '/images/apps/securopass/logo.svg',
    summary:
      'A calm, open-source, fingerprint-protected Android password manager with zero proprietary servers and zero master passwords to remember — encrypting every entry locally with AES-256-GCM and backing up an opaque binary blob to your own Google Drive.',
    whyIBuiltIt:
      'I built SecuroPass when my wife told me she wanted an offline-first password app with a very specific set of features: fast to search, fingerprint-protected without memorizing yet another master password, flexible enough for phone-number and PIN-only accounts, and quietly backed up without trusting a third-party cloud vault. So I engineered it from scratch in Kotlin and open-sourced it under GPL-3.0.',
    highlights: [
      'Hardware-Backed Android Keystore + Fingerprint Gate',
      '4 KiB-Padded Opaque Backup to Your Own Google Drive',
      'Zero Master Password · Open Source (GPL-3.0)',
    ],
    features: [
      {
        title: 'Fingerprint Gate + 5-Minute Session',
        summary:
          'Browse account titles immediately; unlock once with your fingerprint for a smooth 5-minute volatile session (configurable), wiping keys from memory the instant your screen turns off.',
      },
      {
        title: 'Zero Master Password Recovery',
        summary:
          'Your 256-bit Data Encryption Key backs up end-to-end encrypted via Android Block Store under your device screen lock — plus an offline biometric-gated Transfer Key QR fallback.',
      },
      {
        title: 'Native Android Autofill & Real-World Fields',
        summary:
          'Fills logins across apps and browsers with Android 11+ inline keyboard chips, one-tap Email/Phone/Username switches, and clean support for PIN-only or Wi-Fi entries.',
      },
      {
        title: 'Clipboard & Screen Safety',
        summary:
          'Screenshots and Android Recents previews are blocked with FLAG_SECURE, and copied passwords are marked sensitive (Android 13+) and auto-cleared after 30 seconds.',
      },
    ],
    architecture: {
      overview:
        'Pure Kotlin Android security architecture with zero vendor backend: every credential payload is encrypted individually with AES-256-GCM bound to its entry ID via AAD, and vault backups are padded to 4 KiB blocks before touching Google Drive.',
      stack: ['Kotlin', 'Room + AES-256-GCM', 'Android Keystore', 'BiometricPrompt', 'Android Block Store', 'Google Drive appDataFolder'],
      pillars: [
        {
          label: 'Hardware-Sealed Cryptography',
          detail:
            'The random 256-bit DEK stays sealed inside Android Keystore with AUTH_BIOMETRIC_STRONG (0-second validity) via BiometricPrompt.CryptoObject.',
        },
        {
          label: 'Opaque 4 KiB-Padded Drive Sync',
          detail:
            'Every save serializes the vault with conflict-free Last-Write-Wins tombstones, pads to 4 KiB blocks so even entry count stays hidden, and syncs to your private drive.appdata scope.',
        },
        {
          label: 'Verifiable & Open Forever',
          detail:
            'Licensed under GNU GPL-3.0 with zero ads, zero telemetry, zero analytics, and two built-in guardrails checking live cloud key health.',
        },
      ],
    },
    useInteractiveMockup: true,
    links: [
      {
        label: 'Visit SecuroPass Website',
        href: 'https://gvrgowtham.github.io/securopass/',
        variant: 'primary',
        external: true,
      },
      {
        label: 'Download Android APK',
        href: 'https://github.com/GVRGowtham/securopass/releases/download/dev-latest/securopass-release.apk',
        variant: 'secondary',
        external: true,
      },
      {
        label: 'View Source on GitHub',
        href: 'https://github.com/GVRGowtham/securopass',
        variant: 'ghost',
        external: true,
      },
      {
        label: 'Privacy Policy',
        href: 'https://gvrgowtham.github.io/securopass/privacy.html',
        variant: 'ghost',
        external: true,
      },
    ],
  },
];

export function getAppBySlug(slug: string): AppItem | undefined {
  return APPS.find((app) => app.slug === slug);
}
