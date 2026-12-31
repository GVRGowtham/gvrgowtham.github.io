export interface NowItem {
  label: string;
  detail: string;
}

export const NOW_DESK = {
  eyebrow: 'Now · On My Desk',
  heading: 'Observing, refining, and keeping moving forward.',
  lastUpdated: 'December 2026',
  items: [
    {
      label: 'Tinkering',
      detail:
        'Bringing Dharma Trails into Android Closed Beta while steadily improving Bloom & Bump, Wanderer’s Ledger, and SecuroPass.',
    },
    {
      label: 'Exploring',
      detail:
        'AI-first development — using AI to accelerate how I build and weaving on-device AI directly into my solutions.',
    },
    {
      label: 'Watching',
      detail:
        'Keeping up weekly with One Piece alongside ongoing seasonal Isekai series.',
    },
  ] as NowItem[],
  motto: {
    quote: '“Keep moving forward.”',
    source: 'Walt Disney · Meet the Robinsons',
  },
} as const;
