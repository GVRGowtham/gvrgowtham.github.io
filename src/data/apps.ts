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

export interface AppTrailer {
  src: string;
  poster: string;
  caption: string;
  buttonLabel: string;
  ariaLabel: string;
}

export interface AppClosedBeta {
  packageId: string;
  webOptInUrl: string;
  playStoreUrl: string;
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
  closedBeta: AppClosedBeta;
  trailer?: AppTrailer;
  screenshots?: AppScreenshot[];
  useInteractiveMockup?: boolean;
  links: AppActionLink[];
}

export const APPS: AppItem[] = [
  {
    slug: 'dharma-trails',
    name: 'Dharma Trails',
    subtitle: 'Living Indian kathas where kids learn values through play.',
    spark: 'Built for a friend’s kid',
    shortStatus: 'Closed Beta',
    workbenchBlurb:
      'Started when a friend wanted an interactive way for their kid to learn everyday values without feeling lectured — turning phone game time into warm, hand-painted Indian kathas.',
    status: 'Android Closed Beta',
    version: 'v0.9.0',
    platform: 'Android',
    accent: '#1E5A45',
    accentDark: '#58B88A',
    accentSoft: 'rgba(30, 90, 69, 0.13)',
    logo: '/images/apps/dharma-trails/logo.png',
    summary:
      'A Studio Ghibli-inspired interactive Indian storybook and gentle puzzle adventure for kids ages 8–13 — bringing Kindness (Daya), Honesty (Satya), and Righteousness (Dharma) alive through voiced stories and choices, 100% offline, ad-free, and kid-safe.',
    whyIBuiltIt:
      'I built Dharma Trails after a friend shared that they wanted an interactive way for their kid to learn the right values without feeling lectured — especially since their kid was already glued to phone games. Instead of fighting screen time with rules, I wanted to meet kids where they already are: turning mobile play into warm, hand-painted Indian kathas where kindness, honesty, and everyday dharma are lived through thoughtful choices and gentle puzzles.',
    highlights: [
      'Living Indian Kathas — Season 1 starts with an 8-chapter Ramayana-inspired trail',
      'Hand-Painted 30fps Story Scenes + 30 Expressive Bundled Voiceovers',
      '100% Offline, Ad-Free & Families-Safe (Zero Accounts, Zero Telemetry)',
    ],
    features: [
      {
        title: 'Values Lived, Never Lectured',
        summary:
          'Explore Kindness (Daya), Honesty (Satya), and Righteousness (Dharma) through replayable story choices with zero judgment or dead ends — designed to spark natural dinner-table conversations with parents.',
      },
      {
        title: 'Pure-Cinema Animated Kathas',
        summary:
          'Every story beat combines hand-painted 30fps animated scenes, top-canopy comic speech bubbles, and 30 bundled neural voiceover clips so characters like Aarav, Chiku, and the River Sprite feel alive without robotic TTS.',
      },
      {
        title: 'Thoughtful Puzzles & Interactive World',
        summary:
          'Weave a twig bridge for Chiku, balance Mandakini river stepping stones, or uncover visual clues inside Sage Atri’s twilight ashram — wrapped in drifting petals, fireflies, and gentle haptic feedback.',
      },
      {
        title: '100% Offline & Parent-Trusted Safety',
        summary:
          'Built from day one for Google Play’s Families Policy and COPPA compliance: zero ads, zero in-app purchases, zero sign-ups, and zero network calls — ideal for flights, road trips, and calm screen time.',
      },
    ],
    architecture: {
      overview:
        'A zero-network, 100% offline interactive storybook engine built with React 19, TypeScript, Vite 8, Tailwind CSS v4, and Framer Motion, packaged via Capacitor 9 with a custom 60fps Canvas2D atmosphere renderer, synthesized Indian pentatonic Web Audio soundscape, and bundled studio voiceovers.',
      stack: [
        'React 19',
        'TypeScript',
        'Vite 8',
        'Tailwind CSS v4',
        'Framer Motion',
        'Capacitor 9',
        'Canvas2D Atmosphere Engine',
        'Web Audio API (Raga Bhupali)',
      ],
      pillars: [
        {
          label: 'Canvas2D Atmosphere & Scene Engine',
          detail:
            'GhibliAtmosphereCanvas renders 60fps fireflies, drifting petals, and interactive touch ripples across dawn, river, and twilight presets, synchronized with Framer Motion transitions and bundled 30fps MP4 story scenes.',
        },
        {
          label: 'Raga Bhupali Audio & Bundled Voices',
          detail:
            'SoundscapeEngine synthesizes Indian pentatonic chimes (Raga Bhupali: C D E G A) and playful squirrel chirps directly via Web Audio API, paired with 30 pre-recorded MP3 character voiceovers in VoiceoverEngine for zero-latency offline playback.',
        },
        {
          label: 'Zero-Network Families-Safe Boundary',
          detail:
            'Capacitor 9 wraps native Haptics, StatusBar, and on-device Preferences storage for virtue progress and replayable story flags — with zero remote APIs, zero analytics SDKs, and webContentsDebuggingEnabled disabled in production.',
        },
      ],
    },
    closedBeta: {
      packageId: 'com.dharmatrails.app',
      webOptInUrl: 'https://play.google.com/apps/testing/com.dharmatrails.app',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.dharmatrails.app',
    },
    trailer: {
      src: '/images/apps/dharma-trails/promo-trailer.mp4',
      poster: '/images/apps/dharma-trails/trailer-poster.jpg',
      caption: 'Official Trailer (0:41) — tap to preview living kathas in motion',
      buttonLabel: 'Watch Official Trailer (0:41)',
      ariaLabel: 'Play the Dharma Trails official trailer',
    },
    screenshots: [
      {
        src: '/images/apps/dharma-trails/shot-trail.webp',
        alt: 'Dharma Trails Season 1 Adventure Trail screen featuring Chapter 1 Chitrakoot Crossing and upcoming chapters',
        caption: 'Season 1 Trail — 8 Ramayana-inspired chapters crafted for mindful play',
      },
    ],
    links: [
      {
        label: 'Visit Dharma Trails Website',
        href: 'https://dharma-trails.web.app/',
        variant: 'primary',
        external: true,
      },
      {
        label: 'Join Android Closed Beta',
        href: '#android-beta',
        variant: 'secondary',
      },
      {
        label: 'Privacy Policy',
        href: 'https://dharma-trails.web.app/privacy.html',
        variant: 'ghost',
        external: true,
      },
    ],
  },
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
        'A hybrid React 19 + Vite 8 application packaged for Android with Capacitor 8, bridged to five custom native Java plugins for OS-level sensors and exact background alarms, backed by Firebase Auth and rule-enforced Cloud Firestore.',
      stack: [
        'React 19',
        'Vite 8',
        'Capacitor 8',
        'Custom Android Java Plugins',
        'Firebase Auth',
        'Cloud Firestore + Security Rules',
        'Firebase Crashlytics',
      ],
      pillars: [
        {
          label: 'Capacitor + Custom Java Bridges',
          detail:
            'Instead of relying on web APIs, five custom Java plugins handle OS internals: StepCounterPlugin reads hardware TYPE_STEP_COUNTER while locked, while NativeGoogleAuthPlugin and CrashlyticsPlugin integrate native Android SDKs.',
        },
        {
          label: 'Background Alarm & Sync Pipeline',
          detail:
            'TabletReminderPlugin pairs TabletAlarmHelper, TabletReminderReceiver, and TabletCloudSync so 1-tap Mark Taken / Snooze notification actions fire reliably offline and reconcile with Firestore without launching the WebView.',
        },
        {
          label: 'Rule-Enforced Data Boundary',
          detail:
            'Firestore rules isolate /users/{uid}/days/{YYYY-MM-DD} strictly to the owner, disable collection listing on /circles/{shareCode}, and use affectedKeys().hasOnly() diffs so family members can only append cheers and membership.',
        },
      ],
    },
    closedBeta: {
      packageId: 'com.bloombump.app',
      webOptInUrl: 'https://play.google.com/apps/testing/com.bloombump.app',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.bloombump.app',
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
        label: 'Join Android Closed Beta',
        href: '#android-beta',
        variant: 'secondary',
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
        'An offline-first TypeScript and React Native (Expo) architecture centered on local SQLite, bundled geospatial/aviation catalogs, three custom native Kotlin Expo modules (AICore Gemini Nano, PDF rendering, and Android AppWidget), and zero-server personal Google Drive backup.',
      stack: [
        'TypeScript',
        'React Native (Expo)',
        '3 Native Kotlin Expo Modules',
        'expo-sqlite',
        'Android AICore (Gemini Nano 4)',
        'Google ML Kit OCR',
        'Google Drive App Backup',
        'Jest (13 Test Suites)',
      ],
      pillars: [
        {
          label: '3 Custom Native Kotlin Modules',
          detail:
            'Bridges native Android capabilities directly into Expo: LocalGenAiModule.kt wraps Android AICore (Gemini Nano 4), LocalPdfRendererModule.kt renders visa/ticket PDFs locally, and TravelWidgetProvider.kt powers the 4×2 Today Mode AppWidget.',
        },
        {
          label: 'On-Device AI & Vision Pipeline',
          detail:
            'Ask My Ledger 2.0 routes natural-language queries across 11 local ledger tools (ledgerAgentTools.ts) with an instant deterministic fallback, while native ML Kit OCR, share-sheet PDF intents, and an offline IATA BCBP parser run fully on-device.',
        },
        {
          label: 'SQLite Core + Bundled Geo Data',
          detail:
            'Trips, expenses, receipts, and vault docs live in expo-sqlite alongside bundled 174-country SVG geometry, 5,333-airport catalogs, Haversine math, offline Pocket FX, and background Google Drive sync — verified by 13 Jest test suites.',
        },
      ],
    },
    closedBeta: {
      packageId: 'com.wanderledger.app',
      webOptInUrl: 'https://play.google.com/apps/testing/com.wanderledger.app',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=com.wanderledger.app',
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
        label: 'Join Android Closed Beta',
        href: '#android-beta',
        variant: 'secondary',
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
        'A 100% native Android security architecture written in Kotlin and Jetpack Compose with manual dependency injection (AppContainer), a JNI/NDK C memory wiper, Room encrypted persistence, an Android AutofillService, and WorkManager-backed zero-knowledge Drive sync.',
      stack: [
        'Kotlin',
        'Jetpack Compose',
        'C / JNI (NDK + CMake)',
        'Room (SQLite)',
        'Android Keystore + BiometricPrompt',
        'AutofillService',
        'WorkManager',
        'Block Store + Drive appDataFolder',
      ],
      pillars: [
        {
          label: 'Keystore + JNI Native Memory Safety',
          detail:
            'KeystoreBiometricKeyManager seals a 256-bit DEK with AUTH_BIOMETRIC_STRONG (0s validity). VaultCrypto encrypts every entry with AES-256-GCM + AAD, while NativeMemoryWiper calls securopass_native.c via JNI to explicitly zero key bytes on lock or screen-off.',
        },
        {
          label: 'Native Autofill & Clean App Graph',
          detail:
            'SecuroAutofillService pairs AutofillStructureParser, CredentialMatcher, and AutofillAuthActivity for inline Android 11+ keyboard chips, wired through a lightweight manual AppContainer with zero reflection overhead.',
        },
        {
          label: 'Opaque 4 KiB Sync & Dual Key Recovery',
          detail:
            'Room stores encrypted payloads plus tombstones; OpaqueVaultCodec + VaultMerger apply LWW merges and 4 KiB padding before VaultSyncWorker uploads to drive.appdata. Key recovery uses Android Block Store E2EE plus an offline TransferKeyQrCodec fallback.',
        },
      ],
    },
    closedBeta: {
      packageId: 'io.github.gvrgowtham.securopass',
      webOptInUrl: 'https://play.google.com/apps/testing/io.github.gvrgowtham.securopass',
      playStoreUrl: 'https://play.google.com/store/apps/details?id=io.github.gvrgowtham.securopass',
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
        label: 'Join Play Closed Beta',
        href: '#android-beta',
        variant: 'secondary',
      },
      {
        label: 'Download Android APK',
        href: 'https://github.com/GVRGowtham/securopass/releases/download/dev-latest/securopass-release.apk',
        variant: 'ghost',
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
