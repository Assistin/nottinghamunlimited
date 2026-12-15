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
    'Real stories and lessons on how to keep innovation alive in your organization — hosted by Bill Nottingham.',
  host: 'Bill Nottingham',
  sourceSite: 'https://www.keepinnoalive.com',
  spotifyShowId: '3AUG6tAS7zlx4lPhtc3ydQ',
  platforms: [
    { label: 'Spotify', href: 'https://open.spotify.com/show/3AUG6tAS7zlx4lPhtc3ydQ' },
    { label: 'Apple Podcasts', href: 'https://podcasts.apple.com/us/podcast/keeping-innovation-alive-the-podcast/id1599233835' },
    { label: 'YouTube', href: 'https://www.youtube.com/@innovate-now' },
    { label: 'Amazon Music', href: 'https://music.amazon.com/podcasts/1223e3ea-d967-4ec2-becb-5a6d05d9dce3/keeping-innovation-alive---the-podcast' },
    { label: 'iHeart', href: 'https://www.iheart.com/podcast/269-bill-nottinghams-keeping-i-90225448/' },
    { label: 'Audible', href: 'https://www.audible.com/pd/Keeping-Innovation-Alive-The-Podcast-Podcast/B08K55HRSY' },
  ],
} as const;

export const episodes: PodcastEpisode[] = [
  {
    episode: 16,
    slug: "s1-episode-16",
    title: "S1: EPISODE 16",
    guest: "Kevin Dexter",
    description: "“Innovation comes from being able to shift from doing something because it's possible, into then doing something because it’s meaningful.” This concept provides some insight into the mindset of our next guest, Kevin Dexter. Kevin has spent much of his career as a leader in consumer-branded companies. And with many of o",
    spotifyEpisodeId: "3rpye7eZsctBQE05KQq4xo",
    sourcePath: "/episodes/s1-episode-16",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/6453ce18fbdfbd61cfc7c254/1683213855406/Podcast-EpisodeTiles-S1E16-Dexter-SOCIAL-NEW.jpg?format=1500w",
  },
  {
    episode: 15,
    slug: "s1-episode-15",
    title: "S1: EPISODE 15",
    guest: "Nick (Capgemini Invent)",
    description: "Nick is a Director for Capgemini Invent and he collaborates with international client companies, where many of which are at the crossroads of new technology, providing strategy from Design to Operations. Prior to Capgemini, Nick was the Co-Founder of InGenius, the Employee Innovation Accelerator for Nestlé",
    spotifyEpisodeId: "6bdbWj3ONRReUQtwWKVEFS",
    sourcePath: "/episodes/s1-episode-15",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/6418bc9f5686ff28622c7d71/1679342757002/_Podcast-EpisodeTiles-Season1-Socials-S1E15.jpg?format=1500w",
  },
  {
    episode: 14,
    slug: "s1-episode-14-encore",
    title: "S1: EPISODE 14",
    guest: "Jim McCann",
    description: "Our next guest needs no introduction. Jim McCann is a successful entrepreneur, business leader, author, media personality, and philanthropist whose passion is helping people deliver smiles. Jim’s belief in the universal need for social connections and interaction led to his founding of 1-800-FLOWERS.COM, Inc. , wher",
    spotifyEpisodeId: "4FWJvZbB6F8UDZkP8KyGCV",
    sourcePath: "/episodes/s1-episode-14-encore",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63a32b360ffbe11fd42bfbe6/1671637818951/Podcast-EpisodeTiles-S1E14-McCann-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 13,
    slug: "s1-episode-13",
    title: "S1: EPISODE 13",
    guest: "Hank Izzo",
    description: "My guest, Hank Izzo has been an innovator in consumer-packaged goods for almost 3 decades. During his 22 year career at Mars he held positions as General Manager, Chief Marketing Officer, and Vice President of R&D and Innovation and was responsible for global innovation platforms for Mars flagship M&M’s Brand.",
    spotifyEpisodeId: "60oCSK2HmwtcOTx5bHIbJF",
    sourcePath: "/episodes/s1-episode-13",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63858502ae615500013458b6/1669694728381/Podcast-EpisodeTiles-S1E13-Izzo-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 12,
    slug: "s1-episode12",
    title: "S1: EPISODE 12",
    guest: "Valerie Weiss",
    description: "My next guest in an award-winning filmmaker and scientist, Valerie Weiss. She has infused her signature blend of elevated and emotional storytelling into her four feature films and dozens of television episodes. Her work has been called \"daringly light\" for the way it embraces controversial topics in enchanting ways an",
    spotifyEpisodeId: "5VI1hahmxHalpFGu8GciVd",
    sourcePath: "/episodes/s1-episode12",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/6385856c8cd7a156622108cc/1669694832351/Podcast-EpisodeTiles-S1E12-Weiss-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 11,
    slug: "s1-episode11",
    title: "S1: EPISODE 11",
    guest: "Rob Meyerson",
    description: "The last couple years have been historic for Space Tourism, thanks to companies like Blue Origin, SpaceX and Virgin Galactic. Our guest, Rob Meyerson, has had more than 30 years experience in the aerospace industry, including serving as the President of Blue Origin from 2003 to 2017. Today, Rob is founder and CEO of De",
    spotifyEpisodeId: "2rs3mOGNk40QpOlm4Lp4gM",
    sourcePath: "/episodes/s1-episode11",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/638586633381284c5176aabf/1669695079525/Podcast-EpisodeTiles-S1E11-ROBMEY-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 10,
    slug: "s1-episode10",
    title: "S1: EPISODE 10",
    guest: "Jennifer Thomas",
    description: "My next guest is Jennifer Thomas, the Managing Director of Plug and Play Tech Center in Cleveland. She also leads the Healthcare Vertical nationally. Plug and Play is the world's largest early stage investor, accelerator and corporate innovation platform headquartered in Silicon Valley. We've seen the landscape of heal",
    spotifyEpisodeId: "4hSwQmln37SJ8fZBUfR2AS",
    sourcePath: "/episodes/s1-episode10",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/638587fb7679a464930fb074/1669695488198/Podcast-EpisodeTiles-S1E11-JENNIFER-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 9,
    slug: "s1-episode9",
    title: "S1: EPISODE 9",
    guest: "Carey Jaros",
    description: "Our guest, Carey Jaros, is CEO of GOJO Industries. Looking back at January 2020, we can all recall being in the beginning of the Pandemic and the global shutdown. She rose to the challenge that month to lead GOJO with purpose - saving lives and making life better through well-being solutions.",
    spotifyEpisodeId: "0TLy1HGlTf4xIHxvznG6AG",
    sourcePath: "/episodes/s1-episode9",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/6385883469c96041ea86ccd1/1669695544231/Podcast-EpisodeTiles-S1E9-JAROS-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 8,
    slug: "s1-episode8",
    title: "S1: EPISODE 8",
    guest: "Kwasi Asare",
    description: "My guest Kwasi Asare, is a Creative Visionary, Entrepreneur, Marketer, and Business Development Executive. He is the founder of The FEEDIA Agency, a global strategy company and Co-Founder of ESAIYO, which connects, preserves and displays important identity and historical data related to NFT's, physical, and virtual obj",
    spotifyEpisodeId: "4JNxc0wC9IjiFcNqUikMnr",
    sourcePath: "/episodes/s1-episode8",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/6385887bfea9e7440663ce89/1669695615965/Podcast-EpisodeTiles-S1E8-KWASI-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 7,
    slug: "s1-episode7",
    title: "S1: EPISODE 7",
    guest: "Francisco Lorite",
    description: "Imagine if you were approached by a group, NFT Genius, to develop a Metaverse called \"Rebel Rabbits\" and then you find out that this project would be a launch pad to a multimedia platform. This was the opportunity and challenge presented to my guest, Francisco Lorite.",
    spotifyEpisodeId: "5ipillHPC9ryYhx8rjPn2o",
    sourcePath: "/episodes/s1-episode7",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63f4476adee0f944a692dcca/1676953455643/Podcast-EpisodeTiles-S1-E7-02-19-21.png?format=1500w",
  },
  {
    episode: 6,
    slug: "s1-episode-6",
    title: "S1: EPISODE 6",
    guest: "Brian Smith",
    description: "I'm sure you could imagine that the job of someone who raises money for medial startups is a difficult one. Now imagine the concept of building up a community to work with you? This is the essential concept behind RedCrow. Brian Smith co-founded RedCrow with his partner, Jerry Harrison, also known as a member of the ba",
    spotifyEpisodeId: "1djdjCD05xbqbS4vcTNGX5",
    sourcePath: "/episodes/s1-episode-6",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/638589543381284c5176efc7/1669695832302/Podcast-EpisodeTiles-S1E6-BRIANSMITH-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 5,
    slug: "s1-episode5",
    title: "S1: EPISODE 5",
    guest: "Mike Dunn",
    description: "Our guest Mike Dunn, former President of Twentieth Century Fox Home Entertainment. Mike has been a pivotal leader in Hollywood by leading the charge to bring movies into our homes.",
    spotifyEpisodeId: "5SFkCePvwdSXZEPpPXPPzU",
    sourcePath: "/episodes/s1-episode5",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63858a0a8b2f31111dd2e96e/1669696014829/Podcast-EpisodeTiles-S1E5-MIKED-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 4,
    slug: "s1-episode-4",
    title: "S1: EPISODE 4",
    guest: "Kim Feast",
    description: "Host, Bill Nottingham, interviews a former world number one ranked athlete in the sport of bodyboarding. Kim Feast has surfed some of the craziest waves in the world, worked with some of the best athletes in the world, documenting them riding waves, which have been seen on the front of magazine publications and retail",
    spotifyEpisodeId: "22JsX8Aba6XxciuDU3movy",
    sourcePath: "/episodes/s1-episode-4",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63858a7a40c0a045c0af217a/1669696133546/Podcast-EpisodeTiles-S1E4-KIMF-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 3,
    slug: "s1-episode3",
    title: "S1: EPISODE 3",
    guest: "Carol Roth",
    description: "Guest, Carol Roth, is a content creator, “recovering” investment banker, author of The War on Small Business, entrepreneur, TV pundit and host, and New York Times bestselling author of The Entrepreneur Equation. She advocates for small businesses, small government, and big hair.",
    spotifyEpisodeId: "0wEi47AwrZO1qsnY9rvoKb",
    sourcePath: "/episodes/s1-episode3",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/638b527ddfd574311609246e/1670075009600/Podcast-EpisodeTiles-S1E3-CAROL-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 2,
    slug: "s1-episode2",
    title: "S1: EPISODE 2",
    guest: "Scott Colosimo",
    description: "In Episode 2 of Keeping Innovation Alive - The Podcast, your host Bill Nottingham interviews Scott Colosimo, CEO of the e-mobility company LAND Energy. Scott is a seasoned innovator and disruptor, and this is his second venture startup. Listen in to learn how this company is more of a data innovation platform that is r",
    spotifyEpisodeId: "5BYGHfZPFuyvA1iujnkvdy",
    sourcePath: "/episodes/s1-episode2",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63858b4d1c8a9f38f1e5b201/1669696337173/Podcast-EpisodeTiles-S1E2-SCOTTC-Social-NEW.jpg?format=1500w",
  },
  {
    episode: 1,
    slug: "s1-episode1",
    title: "S1: EPISODE 1",
    guest: "Kyle Walker & Tyler Wallis",
    description: "For our very first episode, I would like to welcome Kyle Walker and Tyler Wallis, two former Amazonian Executives. Many of us our customers of Amazon, especially during the pandemic, but few of us know what the company is like from the inside. Kyle and Tyler will share some insights with us to help explain how Amazon a",
    spotifyEpisodeId: "1khRikC52Nfs833ek45AsT",
    sourcePath: "/episodes/s1-episode1",
    image: "https://static1.squarespace.com/static/62295f85145d31649532c3fc/t/63858b803d868e2a6346183c/1669696388143/Podcast-EpisodeTiles-S1E1-KYLETYLER-Social-NEW.jpg?format=1500w",
  },
];

export function spotifyEpisodeEmbed(id: string) {
  return `https://open.spotify.com/embed/episode/${id}?utm_source=generator`;
}

export function spotifyShowEmbed(showId: string = podcast.spotifyShowId) {
  return `https://open.spotify.com/embed/show/${showId}?utm_source=generator`;
}
