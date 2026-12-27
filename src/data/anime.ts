export interface AnimeFavorite {
  id: string;
  title: string;
  japaneseTitle: string;
  character: string;
  quote: string;
  quoteSub?: string;
  note: string;
  art: string;
  artAlt: string;
}

export const ANIME_SHELF = {
  intro:
    'Outside of engineering leadership and tinkering on life apps, I am a full-hearted anime otaku. Stories about quiet loyalty, longing across time, and choosing what matters most tend to stay with me long after the credits roll.',
  allTimeFavorites: [
    {
      id: 'one-piece',
      title: 'One Piece',
      japaneseTitle: 'ワンピース',
      character: 'Roronoa Zoro',
      quote: '“Nothing happened.”',
      quoteSub: 'Thriller Bark · Unspoken loyalty',
      note: 'Endless adventure, world-building that rewards patience, and a crew that would carry the world for each other without ever asking for credit.',
      art: '/images/art/anime-zoro.webp',
      artAlt: 'Watercolor anime-inspired illustration of a stoic green-haired swordsman standing tall with crossed arms at dusk',
    },
    {
      id: 'your-name',
      title: 'Your Name',
      japaneseTitle: '君の名は。',
      character: 'Taki & Mitsuha',
      quote: '“Kimi no namae wa?”',
      quoteSub: '君の名前は。 · That final staircase at magic hour',
      note: 'Few films capture longing, memory, and the quiet magic of finding someone across time quite like Makoto Shinkai’s masterpiece.',
      art: '/images/art/anime-your-name.webp',
      artAlt: 'Painterly twilight illustration of two young people turning back toward each other on red-railed Tokyo stairs beneath a glowing comet',
    },
    {
      id: 'weathering-with-you',
      title: 'Weathering with You',
      japaneseTitle: '天気の子',
      character: 'Hodaka & Hina',
      quote: '“I want you more than any blue sky.”',
      quoteSub: 'Rooftop shrine · Sunbeams breaking through Tokyo rain',
      note: 'Rain-soaked rooftops, sunlit clouds, and a story that dares to choose the people you love over playing it safe.',
      art: '/images/art/anime-weathering.webp',
      artAlt: 'Luminous painterly illustration of a boy and girl beside a mossy rooftop torii shrine as golden sunlight pierces Tokyo rain clouds',
    },
  ] as AnimeFavorite[],
  currentlyWatching: [
    {
      title: 'One Piece',
      tag: 'Ongoing · Weekly Ritual',
      note: 'Still sailing along with the Straw Hats every week — never gets old.',
    },
    {
      title: 'Ongoing Seasonal Isekai',
      tag: 'Comfort Genre',
      note: 'Always have a couple of new-world adventure and reincarnation shows queued up to unwind after work.',
    },
  ],
} as const;
