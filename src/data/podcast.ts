export type PodcastEpisode = {
  episode: number;
  slug: string;
  title: string;
  guest: string;
  description: string;
  /** Short gallery-tile bio; first names only, drawn from episode notes. */
  tileBio: string;
  spotifyEpisodeId: string;
  sourcePath: string;
  image?: string;
};

export const podcast = {
  name: 'Keeping Innovation Alive',
  tagline: '10-minute talks with innovation leaders, founders, and executives',
  description:
    '10-minute talks with innovation leaders, founders, and executives sharing real stories and lessons on how to keep innovation alive in your organization — hosted by Bill Nottingham.',
  host: 'Bill Nottingham',
  sourceSite: 'https://www.keepinnoalive.com',
  spotifyShowId: '3AUG6tAS7zlx4lPhtc3ydQ',
  /** Official show trailer: “Introducing Keeping Innovation Alive” (episodeType: trailer). */
  spotifyTrailerEpisodeId: '1jhwVN7Bs0LPm73OBym1uA',
  /** Hosted show art for OG/share; episode tiles are hosted under /images/podcast/episodes/. */
  ogImage: '/images/podcast/keepinnoalive-og.jpg',
  logo: '/images/podcast/keepinnoalive-logo.png',
  sizzle: {
    src: '/images/podcast/sizzle.mp4',
    poster: '/images/podcast/sizzle-poster.jpg',
    /** Slow enough to tame ~4s RGB glitch flashes under a dark veil. */
    playbackRate: 0.4,
  },
  /**
   * Floating platform carousel (keepinnoalive.com order + hosted art).
   * Each card CTA is “LISTEN & SUBSCRIBE” → show URL on that platform.
   */
  platforms: [
    {
      label: 'Spotify',
      href: 'https://open.spotify.com/show/3AUG6tAS7zlx4lPhtc3ydQ',
      image: '/images/podcast/platforms/spotify.png',
    },
    {
      label: 'Apple Podcasts',
      href: 'https://podcasts.apple.com/us/podcast/keeping-innovation-alive-the-podcast/id1599233835',
      image: '/images/podcast/platforms/apple.png',
    },
    {
      label: 'Amazon Music',
      href: 'https://music.amazon.com/podcasts/1223e3ea-d967-4ec2-becb-5a6d05d9dce3/keeping-innovation-alive---the-podcast',
      image: '/images/podcast/platforms/amazon.png',
    },
    {
      label: 'iHeart',
      href: 'https://www.iheart.com/podcast/269-bill-nottinghams-keeping-i-90225448/',
      image: '/images/podcast/platforms/iheart.png',
    },
    {
      label: 'Audible',
      href: 'https://www.audible.com/pd/Keeping-Innovation-Alive-The-Podcast-Podcast/B08K55HRSY',
      image: '/images/podcast/platforms/audible.png',
    },
    {
      label: 'Deezer',
      href: 'https://deezer.page.link/F92uDUZe1tphhuYC8',
      image: '/images/podcast/platforms/deezer.png',
    },
    {
      label: 'TuneIn',
      href: 'https://tun.in/pk39G',
      image: '/images/podcast/platforms/tunein.png',
    },
    {
      label: 'Pandora',
      href: 'https://pandora.app.link/BZN8eiBOnGb',
      image: '/images/podcast/platforms/pandora.png',
    },
  ],
} as const;

export const episodes: PodcastEpisode[] = [
  {
    episode: 16,
    slug: 's1-episode-16',
    title: 'S1: EPISODE 16',
    guest: 'Kevin Dexter',
    description:
      '“Innovation comes from being able to shift from doing something because it\'s possible, into then doing something because it’s meaningful.” Kevin Dexter has spent much of his career as a leader in consumer-branded companies.',
    tileBio:
      'Kevin has spent much of his career leading consumer-branded companies. He is EVP and President of the Dealer Business Unit at Springs Window Fashions.',
    spotifyEpisodeId: '3rpye7eZsctBQE05KQq4xo',
    sourcePath: '/episodes/s1-episode-16',
    image: '/images/podcast/episodes/s1e16.jpg?v=clean',
  },
  {
    episode: 15,
    slug: 's1-episode-15',
    title: 'S1: EPISODE 15',
    guest: 'Nick (Capgemini Invent)',
    description:
      'Nick is a Director for Capgemini Invent, collaborating with international clients at the crossroads of new technology — from Design to Operations. Previously Co-Founder of InGenius, the Employee Innovation Accelerator for Nestlé.',
    tileBio:
      'Nick is a Director at Capgemini Invent, working with international clients from design through operations. He previously co-founded Ingenius, Nestlé’s employee innovation program.',
    spotifyEpisodeId: '6bdbWj3ONRReUQtwWKVEFS',
    sourcePath: '/episodes/s1-episode-15',
    image: '/images/podcast/episodes/s1e15.jpg?v=clean',
  },
  {
    episode: 14,
    slug: 's1-episode-14-encore',
    title: 'S1: EPISODE 14',
    guest: 'Jim McCann',
    description:
      'Jim McCann is an entrepreneur, business leader, author, media personality, and philanthropist whose passion is helping people deliver smiles. His belief in social connection led to founding 1-800-FLOWERS.COM, Inc.',
    tileBio:
      'Jim is an entrepreneur, author, and philanthropist whose work centers on helping people deliver smiles. His belief in social connection led him to found 1-800-FLOWERS.COM, Inc.',
    spotifyEpisodeId: '4FWJvZbB6F8UDZkP8KyGCV',
    sourcePath: '/episodes/s1-episode-14-encore',
    image: '/images/podcast/episodes/s1e14.jpg?v=clean',
  },
  {
    episode: 13,
    slug: 's1-episode-13',
    title: 'S1: EPISODE 13',
    guest: 'Hank Izzo',
    description:
      'Hank Izzo has been an innovator in consumer-packaged goods for nearly three decades. At Mars he held roles as General Manager, CMO, and VP of R&D and Innovation for global platforms including the M&M’s brand.',
    tileBio:
      'Hank spent nearly three decades innovating in consumer-packaged goods, including senior Mars roles on the M&M’s brand. He now advises, invests, and founds startups through BriteGreens LLC.',
    spotifyEpisodeId: '60oCSK2HmwtcOTx5bHIbJF',
    sourcePath: '/episodes/s1-episode-13',
    image: '/images/podcast/episodes/s1e13.jpg?v=clean',
  },
  {
    episode: 12,
    slug: 's1-episode12',
    title: 'S1: EPISODE 12',
    guest: 'Valerie Weiss',
    description:
      'Award-winning filmmaker and scientist Valerie Weiss blends elevated, emotional storytelling across feature films and television — work often called “daringly light” for how it embraces difficult topics.',
    tileBio:
      'Valerie is an award-winning filmmaker and scientist whose storytelling spans feature films and television. Her work has been called “daringly light” for the way it embraces difficult topics.',
    spotifyEpisodeId: '5VI1hahmxHalpFGu8GciVd',
    sourcePath: '/episodes/s1-episode12',
    image: '/images/podcast/episodes/s1e12.jpg?v=clean',
  },
  {
    episode: 11,
    slug: 's1-episode11',
    title: 'S1: EPISODE 11',
    guest: 'Rob Meyerson',
    description:
      'Rob Meyerson brings more than 30 years in aerospace, including serving as President of Blue Origin from 2003 to 2017. Today he is founder and CEO of Delalune Space.',
    tileBio:
      'Rob has more than 30 years in aerospace, including serving as President of Blue Origin from 2003 to 2017. He is founder and CEO of Delalune Space.',
    spotifyEpisodeId: '2rs3mOGNk40QpOlm4Lp4gM',
    sourcePath: '/episodes/s1-episode11',
    image: '/images/podcast/episodes/s1e11.jpg?v=clean',
  },
  {
    episode: 10,
    slug: 's1-episode10',
    title: 'S1: EPISODE 10',
    guest: 'Jennifer Thomas',
    description:
      'Jennifer Thomas is Managing Director of Plug and Play Tech Center in Cleveland and leads the Healthcare Vertical nationally for the world’s largest early-stage investor, accelerator, and corporate innovation platform.',
    tileBio:
      'Jennifer is Managing Director of Plug and Play Tech Center in Cleveland and leads its Healthcare Vertical nationally. Plug and Play is the world’s largest early-stage investor, accelerator, and corporate innovation platform.',
    spotifyEpisodeId: '4hSwQmln37SJ8fZBUfR2AS',
    sourcePath: '/episodes/s1-episode10',
    image: '/images/podcast/episodes/s1e10.jpg?v=clean',
  },
  {
    episode: 9,
    slug: 's1-episode9',
    title: 'S1: EPISODE 9',
    guest: 'Carey Jaros',
    description:
      'Carey Jaros, CEO of GOJO Industries, rose to lead with purpose as the pandemic began — saving lives and making life better through well-being solutions.',
    tileBio:
      'Carey is CEO of GOJO Industries. She led the company with purpose as the pandemic began, focused on well-being solutions.',
    spotifyEpisodeId: '0TLy1HGlTf4xIHxvznG6AG',
    sourcePath: '/episodes/s1-episode9',
    image: '/images/podcast/episodes/s1e09.jpg?v=clean',
  },
  {
    episode: 8,
    slug: 's1-episode8',
    title: 'S1: EPISODE 8',
    guest: 'Kwasi Asare',
    description:
      'Kwasi Asare is a creative visionary, entrepreneur, marketer, and business development executive — founder of The FEEDIA Agency and Co-Founder of ESAIYO.',
    tileBio:
      'Kwasi is founder of The FEEDIA Agency and co-founder of ESAIYO. His innovation career grew from earlier work at Sony Music and Bad Boy Entertainment.',
    spotifyEpisodeId: '4JNxc0wC9IjiFcNqUikMnr',
    sourcePath: '/episodes/s1-episode8',
    image: '/images/podcast/episodes/s1e08.jpg?v=clean',
  },
  {
    episode: 7,
    slug: 's1-episode7',
    title: 'S1: EPISODE 7',
    guest: 'Francisco Lorite',
    description:
      'Francisco Lorite was approached by NFT Genius to develop a Metaverse called “Rebel Rabbits” — a launch pad into a broader multimedia platform.',
    tileBio:
      'Francisco is a storyteller who developed the Rebel Rabbits Metaverse for NFT Genius. That project became a launch pad for a broader multimedia platform.',
    spotifyEpisodeId: '5ipillHPC9ryYhx8rjPn2o',
    sourcePath: '/episodes/s1-episode7',
    image: '/images/podcast/episodes/s1e07.jpg?v=clean',
  },
  {
    episode: 6,
    slug: 's1-episode-6',
    title: 'S1: EPISODE 6',
    guest: 'Brian Smith',
    description:
      'Brian Smith co-founded RedCrow with Jerry Harrison, building community around raising capital for medical startups — innovation through connection, not just capital.',
    tileBio:
      'Brian co-founded RedCrow with Jerry Harrison, building a community around raising capital for medical startups. He also co-founded The Main Stage pitching tool with Aishlin Harrison.',
    spotifyEpisodeId: '1djdjCD05xbqbS4vcTNGX5',
    sourcePath: '/episodes/s1-episode-6',
    image: '/images/podcast/episodes/s1e06.jpg?v=clean',
  },
  {
    episode: 5,
    slug: 's1-episode5',
    title: 'S1: EPISODE 5',
    guest: 'Mike Dunn',
    description:
      'Mike Dunn, former President of Twentieth Century Fox Home Entertainment, was a pivotal Hollywood leader bringing movies into our homes.',
    tileBio:
      'Mike is former President of Twentieth Century Fox Home Entertainment and helped bring movies into homes. At Fox he also served as an entertainment executive for James Cameron during Avatar.',
    spotifyEpisodeId: '5SFkCePvwdSXZEPpPXPPzU',
    sourcePath: '/episodes/s1-episode5',
    image: '/images/podcast/episodes/s1e05.jpg?v=clean',
  },
  {
    episode: 4,
    slug: 's1-episode-4',
    title: 'S1: EPISODE 4',
    guest: 'Kim Feast',
    description:
      'Former world number-one bodyboarder Kim Feast has surfed some of the craziest waves in the world and documented elite athletes for magazines and retail.',
    tileBio:
      'Kim is a former world number-one bodyboarder who has surfed some of the craziest waves in the world. He documents elite athletes for magazines and retail through photography.',
    spotifyEpisodeId: '22JsX8Aba6XxciuDU3movy',
    sourcePath: '/episodes/s1-episode-4',
    image: '/images/podcast/episodes/s1e04.jpg?v=clean',
  },
  {
    episode: 3,
    slug: 's1-episode3',
    title: 'S1: EPISODE 3',
    guest: 'Carol Roth',
    description:
      'Carol Roth is a content creator, “recovering” investment banker, entrepreneur, and New York Times bestselling author who advocates for small businesses, small government, and big hair.',
    tileBio:
      'Carol is a content creator, “recovering” investment banker, entrepreneur, and New York Times bestselling author. She advocates for small businesses, small government, and big hair.',
    spotifyEpisodeId: '0wEi47AwrZO1qsnY9rvoKb',
    sourcePath: '/episodes/s1-episode3',
    image: '/images/podcast/episodes/s1e03.jpg?v=clean',
  },
  {
    episode: 2,
    slug: 's1-episode2',
    title: 'S1: EPISODE 2',
    guest: 'Scott Colosimo',
    description:
      'Scott Colosimo, CEO of e-mobility company LAND Energy, is a seasoned innovator and disruptor — and this is his second venture startup, built as a data innovation platform.',
    tileBio:
      'Scott is CEO of LAND Energy in Cleveland, building the intelligence layer for energy and mobility. LAND builds the machines and the energy layer, with a connected swappable battery system across vehicles, batteries, IoT, and data.',
    spotifyEpisodeId: '5BYGHfZPFuyvA1iujnkvdy',
    sourcePath: '/episodes/s1-episode2',
    image: '/images/podcast/episodes/s1e02.jpg?v=clean',
  },
  {
    episode: 1,
    slug: 's1-episode1',
    title: 'S1: EPISODE 1',
    guest: 'Kyle Walker & Tyler Wallis',
    description:
      'Former Amazon executives Kyle Walker and Tyler Wallis share insider insights on how Amazon approaches innovation — and what others can learn from the inside.',
    tileBio:
      'Kyle and Tyler are former Amazon executives who share how Amazon approaches innovation. They are partners at The Lab Consult, and Tyler hosts the Think like Amazon podcast.',
    spotifyEpisodeId: '1khRikC52Nfs833ek45AsT',
    sourcePath: '/episodes/s1-episode1',
    image: '/images/podcast/episodes/s1e01.jpg?v=clean',
  },
];

export function spotifyEpisodeEmbed(id: string) {
  return `https://open.spotify.com/embed/episode/${id}?utm_source=generator`;
}

export function spotifyEpisodeUrl(id: string) {
  return `https://open.spotify.com/episode/${id}`;
}

export function episodeHeading(episode: PodcastEpisode) {
  return episode.guest;
}

export function episodeMeta(episode: PodcastEpisode) {
  return `Episode ${episode.episode}`;
}

/** Canonical on-site episode page (migrated from keepinnoalive.com notes). */
export function episodePath(episode: PodcastEpisode | string) {
  const slug = typeof episode === 'string' ? episode : episode.slug;
  return `/listen/${slug}`;
}
