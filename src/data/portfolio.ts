export type PortfolioItem = {
  name: string;
  href: string;
  image: string;
  sectors: string[];
  thesis: string;
  status: 'Active' | 'Fund' | 'Acquired';
};

export const portfolio: PortfolioItem[] = [
  {
    name: 'Delta Blockchain Fund',
    href: 'https://deltafund.io',
    image: '/images/portfolio/delta-blockchain.png',
    sectors: ['Digital Assets'],
    thesis: 'Institutional digital-asset fund focused on blockchain infrastructure and applications.',
    status: 'Fund',
  },
  {
    name: 'Cleveland Diagnostics',
    href: 'https://www.clevelanddx.com',
    image: '/images/portfolio/cleveland-dx.png',
    sectors: ['Med Tech'],
    thesis: 'Novel blood-based diagnostics platform improving early disease detection.',
    status: 'Active',
  },
  {
    name: 'Incisive Ventures',
    href: 'https://incisive.vc',
    image: '/images/portfolio/incisive.png',
    sectors: ['Venture Fund'],
    thesis: 'Early-stage fund backing technical founders building breakthrough companies.',
    status: 'Fund',
  },
  {
    name: 'Ohio Impact Fund',
    href: 'https://www.ohioimpact.vc',
    image: '/images/portfolio/ohio-impact.png',
    sectors: ['Impact', 'Venture Fund'],
    thesis: 'Regional impact capital for companies creating measurable economic outcomes in Ohio.',
    status: 'Fund',
  },
  {
    name: 'Club Car Tempo Walk',
    href: 'https://www.clubcar.com/en-us/golf-operations/fleet-golf/tempo-walk',
    image: '/images/portfolio/club-car.png',
    sectors: ['e-Mobility'],
    thesis: 'Next-generation golf fleet mobility improving pace of play and operator economics.',
    status: 'Active',
  },
  {
    name: 'Land Energy',
    href: 'https://landmoto.io',
    image: '/images/portfolio/land-energy.png',
    sectors: ['e-Mobility'],
    thesis: 'Electric motorcycle platform designed for performance and everyday usability.',
    status: 'Active',
  },
  {
    name: 'Pro2Cool by Tectraum',
    href: 'https://www.pro2coolrx.com',
    image: '/images/portfolio/pro2cool.png',
    sectors: ['Med Tech'],
    thesis: 'Targeted cooling technology for concussion and neuroprotective care pathways.',
    status: 'Active',
  },
  {
    name: 'Navage',
    href: 'https://www.navage.com',
    image: '/images/portfolio/navage.png',
    sectors: ['Consumer Health'],
    thesis: 'Consumer sinus-care brand scaled through product innovation and distribution.',
    status: 'Acquired',
  },
  {
    name: 'ClotChip by Xatek',
    href: 'https://www.clotchip.com',
    image: '/images/portfolio/clotchip.png',
    sectors: ['Med Tech'],
    thesis: 'Point-of-care clotting assessment technology for faster clinical decisions.',
    status: 'Active',
  },
  {
    name: 'ONS SPAC',
    href: 'https://www.marketwatch.com/investing/stock/ons.ut',
    image: '/images/portfolio/ons-spac.png',
    sectors: ['SPAC'],
    thesis: 'Public-market vehicle supporting transformative company formation and growth.',
    status: 'Active',
  },
  {
    name: 'Midas Healthcare Solutions',
    href: 'https://midashs.com',
    image: '/images/portfolio/midas.png',
    sectors: ['Healthcare'],
    thesis: 'Healthcare services and technology improving operational and clinical outcomes.',
    status: 'Active',
  },
  {
    name: 'Ohio Angel Collective',
    href: 'https://www.ohioangelcollective.com/',
    image: '/images/portfolio/ohio-angel.png',
    sectors: ['Angel Network'],
    thesis: 'Ohio angel network connecting founders with regional capital and operators.',
    status: 'Fund',
  },
  {
    name: 'Polar Delight',
    href: '#polar-delight',
    image: '/images/portfolio/polar-delight.png',
    sectors: ['Consumer'],
    thesis: 'Consumer brand opportunity aligned with NUV’s product and commercialization expertise.',
    status: 'Active',
  },
  {
    name: 'Jacuzzi Brands',
    href: 'https://www.jacuzzi.com/en-us/',
    image: '/images/portfolio/jacuzzi.png',
    sectors: ['Consumer Brand'],
    thesis: 'Iconic wellness brand with enduring category leadership and distribution strength.',
    status: 'Active',
  },
];

export const partners = [
  {
    name: 'CTA',
    href: 'https://www.cta.tech',
    image: '/images/partners/cta.png',
  },
  {
    name: 'Fast Company Executive Board',
    href: 'https://www.fastcompany.com/fast-company-executive-board',
    image: '/images/partners/fastco.png',
  },
  {
    name: 'WEDO',
    href: 'https://www.joinwedo.org',
    image: '/images/partners/wedo.png',
  },
  {
    name: 'Skyfall Ventures',
    href: 'https://www.linkedin.com/company/skyfall-ventures-llc',
    image: '/images/partners/skyfall.png',
  },
  {
    name: 'Ohio Angel Collective',
    href: 'https://www.ohioangelcollective.com',
    image: '/images/partners/oac.png',
  },
] as const;
