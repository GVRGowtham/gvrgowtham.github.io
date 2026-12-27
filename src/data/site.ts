export const SITE = {
  name: 'Venkat Raman',
  shortName: 'Venkat',
  brand: 'vg.life.apps',
  role: 'Engineering Manager at Google',
  tagline: 'Forever a student & builder.',
  location: 'Bangalore, India',
  headline: 'Building quiet, thoughtful apps for real-life moments.',
  intro:
    "I'm Venkat Raman — an Engineering Manager at Google based in Bangalore, and forever a student and builder at heart. After 7+ years as a hands-on engineer, I still love sitting down with a real-world annoyance, thinking through every edge case, and crafting calm, privacy-respecting apps under my indie workshop, vg.life.apps.",
  brandStory:
    'vg stands for my initials. vg.life.apps is my personal indie workshop — a quiet corner where everyday problems shared by friends, family, and my own travels turn into offline-first software polished enough to share.',
  email: 'vg.life.apps@gmail.com',
  links: {
    github: 'https://github.com/GVRGowtham',
    linkedin: 'https://www.linkedin.com/in/gvr26/',
    email: 'mailto:vg.life.apps@gmail.com',
    // Paste your public Google Play Developer Page URL here once your first app launches to Production:
    // e.g. 'https://play.google.com/store/apps/dev?id=1234567890'
    googlePlayDevUrl: '',
  },
  disclaimer:
    'Personal projects built independently under vg.life.apps — views and apps are my own.',
  principles: [
    {
      num: '01',
      title: 'Born from Real Life',
      description:
        'Every app starts with a real person and a genuine friction point — never a feature checklist chasing trends.',
    },
    {
      num: '02',
      title: 'Offline-First & Private',
      description:
        'Your memories, health logs, and passwords belong on your device or in your own personal Google Drive — never on third-party servers.',
    },
    {
      num: '03',
      title: 'Thought Through, End to End',
      description:
        'Curious by nature and methodical in solutioning — sweating the quiet details like biometric grace windows, airplane-mode UX, and zero-clutter screens.',
    },
  ],
} as const;
