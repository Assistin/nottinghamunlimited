export type PodcastEpisode = {
  episode: number;
  slug: string;
  title: string;
  guest: string;
  description: string;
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
  /** Hosted show art for OG/share; episode tiles still use Squarespace CDN until cutover. */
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
    spotifyEpisodeId: '3rpye7eZsctBQE05KQq4xo',
    sourcePath: '/episodes/s1-episode-16',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/6453ce18fbdfbd61cfc7c254/1683213855406/Podcast-EpisodeTiles-S1E16-Dexter-SOCIAL-NEW.jpg?format=1500w',
  },
  {
    episode: 15,
    slug: 's1-episode-15',
    title: 'S1: EPISODE 15',
    guest: 'Nick (Capgemini Invent)',
    description:
      'Nick is a Director for Capgemini Invent, collaborating with international clients at the crossroads of new technology — from Design to Operations. Previously Co-Founder of InGenius, the Employee Innovation Accelerator for Nestlé.',
    spotifyEpisodeId: '6bdbWj3ONRReUQtwWKVEFS',
    sourcePath: '/episodes/s1-episode-15',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/6418bc9f5686ff28622c7d71/1679342757002/_Podcast-EpisodeTiles-Season1-Socials-S1E15.jpg?format=1500w',
  },
  {
    episode: 14,
    slug: 's1-episode-14-encore',
    title: 'S1: EPISODE 14',
    guest: 'Jim McCann',
    description:
      'Jim McCann is an entrepreneur, business leader, author, media personality, and philanthropist whose passion is helping people deliver smiles. His belief in social connection led to founding 1-800-FLOWERS.COM, Inc.',
    spotifyEpisodeId: '4FWJvZbB6F8UDZkP8KyGCV',
    sourcePath: '/episodes/s1-episode-14-encore',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63a32b360ffbe11fd42bfbe6/1671637818951/Podcast-EpisodeTiles-S1E14-McCann-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 13,
    slug: 's1-episode-13',
    title: 'S1: EPISODE 13',
    guest: 'Hank Izzo',
    description:
      'Hank Izzo has been an innovator in consumer-packaged goods for nearly three decades. At Mars he held roles as General Manager, CMO, and VP of R&D and Innovation for global platforms including the M&M’s brand.',
    spotifyEpisodeId: '60oCSK2HmwtcOTx5bHIbJF',
    sourcePath: '/episodes/s1-episode-13',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63858502ae615500013458b6/1669694728381/Podcast-EpisodeTiles-S1E13-Izzo-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 12,
    slug: 's1-episode12',
    title: 'S1: EPISODE 12',
    guest: 'Valerie Weiss',
    description:
      'Award-winning filmmaker and scientist Valerie Weiss blends elevated, emotional storytelling across feature films and television — work often called “daringly light” for how it embraces difficult topics.',
    spotifyEpisodeId: '5VI1hahmxHalpFGu8GciVd',
    sourcePath: '/episodes/s1-episode12',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/6385856c8cd7a156622108cc/1669694832351/Podcast-EpisodeTiles-S1E12-Weiss-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 11,
    slug: 's1-episode11',
    title: 'S1: EPISODE 11',
    guest: 'Rob Meyerson',
    description:
      'Rob Meyerson brings more than 30 years in aerospace, including serving as President of Blue Origin from 2003 to 2017. Today he is founder and CEO of Delalune Space.',
    spotifyEpisodeId: '2rs3mOGNk40QpOlm4Lp4gM',
    sourcePath: '/episodes/s1-episode11',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/638586633381284c5176aabf/1669695079525/Podcast-EpisodeTiles-S1E11-ROBMEY-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 10,
    slug: 's1-episode10',
    title: 'S1: EPISODE 10',
    guest: 'Jennifer Thomas',
    description:
      'Jennifer Thomas is Managing Director of Plug and Play Tech Center in Cleveland and leads the Healthcare Vertical nationally for the world’s largest early-stage investor, accelerator, and corporate innovation platform.',
    spotifyEpisodeId: '4hSwQmln37SJ8fZBUfR2AS',
    sourcePath: '/episodes/s1-episode10',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/638587fb7679a464930fb074/1669695488198/Podcast-EpisodeTiles-S1E11-JENNIFER-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 9,
    slug: 's1-episode9',
    title: 'S1: EPISODE 9',
    guest: 'Carey Jaros',
    description:
      'Carey Jaros, CEO of GOJO Industries, rose to lead with purpose as the pandemic began — saving lives and making life better through well-being solutions.',
    spotifyEpisodeId: '0TLy1HGlTf4xIHxvznG6AG',
    sourcePath: '/episodes/s1-episode9',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/6385883469c96041ea86ccd1/1669695544231/Podcast-EpisodeTiles-S1E9-JAROS-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 8,
    slug: 's1-episode8',
    title: 'S1: EPISODE 8',
    guest: 'Kwasi Asare',
    description:
      'Kwasi Asare is a creative visionary, entrepreneur, marketer, and business development executive — founder of The FEEDIA Agency and Co-Founder of ESAIYO.',
    spotifyEpisodeId: '4JNxc0wC9IjiFcNqUikMnr',
    sourcePath: '/episodes/s1-episode8',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/6385887bfea9e7440663ce89/1669695615965/Podcast-EpisodeTiles-S1E8-KWASI-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 7,
    slug: 's1-episode7',
    title: 'S1: EPISODE 7',
    guest: 'Francisco Lorite',
    description:
      'Francisco Lorite was approached by NFT Genius to develop a Metaverse called “Rebel Rabbits” — a launch pad into a broader multimedia platform.',
    spotifyEpisodeId: '5ipillHPC9ryYhx8rjPn2o',
    sourcePath: '/episodes/s1-episode7',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63f4476adee0f944a692dcca/1676953455643/Podcast-EpisodeTiles-S1-E7-02-19-21.png?format=1500w',
  },
  {
    episode: 6,
    slug: 's1-episode-6',
    title: 'S1: EPISODE 6',
    guest: 'Brian Smith',
    description:
      'Brian Smith co-founded RedCrow with Jerry Harrison, building community around raising capital for medical startups — innovation through connection, not just capital.',
    spotifyEpisodeId: '1djdjCD05xbqbS4vcTNGX5',
    sourcePath: '/episodes/s1-episode-6',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/638589543381284c5176efc7/1669695832302/Podcast-EpisodeTiles-S1E6-BRIANSMITH-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 5,
    slug: 's1-episode5',
    title: 'S1: EPISODE 5',
    guest: 'Mike Dunn',
    description:
      'Mike Dunn, former President of Twentieth Century Fox Home Entertainment, was a pivotal Hollywood leader bringing movies into our homes.',
    spotifyEpisodeId: '5SFkCePvwdSXZEPpPXPPzU',
    sourcePath: '/episodes/s1-episode5',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63858a0a8b2f31111dd2e96e/1669696014829/Podcast-EpisodeTiles-S1E5-MIKED-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 4,
    slug: 's1-episode-4',
    title: 'S1: EPISODE 4',
    guest: 'Kim Feast',
    description:
      'Former world number-one bodyboarder Kim Feast has surfed some of the craziest waves in the world and documented elite athletes for magazines and retail.',
    spotifyEpisodeId: '22JsX8Aba6XxciuDU3movy',
    sourcePath: '/episodes/s1-episode-4',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63858a7a40c0a045c0af217a/1669696133546/Podcast-EpisodeTiles-S1E4-KIMF-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 3,
    slug: 's1-episode3',
    title: 'S1: EPISODE 3',
    guest: 'Carol Roth',
    description:
      'Carol Roth is a content creator, “recovering” investment banker, entrepreneur, and New York Times bestselling author who advocates for small businesses, small government, and big hair.',
    spotifyEpisodeId: '0wEi47AwrZO1qsnY9rvoKb',
    sourcePath: '/episodes/s1-episode3',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/638b527ddfd574311609246e/1670075009600/Podcast-EpisodeTiles-S1E3-CAROL-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 2,
    slug: 's1-episode2',
    title: 'S1: EPISODE 2',
    guest: 'Scott Colosimo',
    description:
      'Scott Colosimo, CEO of e-mobility company LAND Energy, is a seasoned innovator and disruptor — and this is his second venture startup, built as a data innovation platform.',
    spotifyEpisodeId: '5BYGHfZPFuyvA1iujnkvdy',
    sourcePath: '/episodes/s1-episode2',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63858b4d1c8a9f38f1e5b201/1669696337173/Podcast-EpisodeTiles-S1E2-SCOTTC-Social-NEW.jpg?format=1500w',
  },
  {
    episode: 1,
    slug: 's1-episode1',
    title: 'S1: EPISODE 1',
    guest: 'Kyle Walker & Tyler Wallis',
    description:
      'Former Amazon executives Kyle Walker and Tyler Wallis share insider insights on how Amazon approaches innovation — and what others can learn from the inside.',
    spotifyEpisodeId: '1khRikC52Nfs833ek45AsT',
    sourcePath: '/episodes/s1-episode1',
    image:
      'https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63858b803d868e2a6346183c/1669696388143/Podcast-EpisodeTiles-S1E1-KYLETYLER-Social-NEW.jpg?format=1500w',
  },
];

export function spotifyEpisodeEmbed(id: string) {
  return `https://open.spotify.com/embed/episode/${id}?utm_source=generator`;
}

export function spotifyShowEmbed(showId: string = podcast.spotifyShowId) {
  return `https://open.spotify.com/embed/show/${showId}?utm_source=generator`;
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
