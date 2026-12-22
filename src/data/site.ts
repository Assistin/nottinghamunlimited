export const site = {
  name: 'Nottingham Unlimited Ventures',
  shortName: 'NUV',
  legalName: 'NOTTINGHAM UNLIMITED VENTURES, LLC',
  url: 'https://www.nottinghamunlimited.com',
  description:
    'Building transformative businesses through patient capital, proven company-building playbooks, and 55 years of innovation expertise. Invest. Build. Scale.',
  location: 'Cleveland, OH',
  email: 'quinn@nottinghamunlimited.com',
  connectSubject: 'Inquiry from the NUV Website',
  social: {
    linkedin: 'https://www.linkedin.com/company/nottinghamunlimited',
    youtube: 'https://www.youtube.com/@nottinghamunlimited',
    spotify: 'https://open.spotify.com/show/3AUG6tAS7zlx4lPhtc3ydQ',
    pitchbook: 'https://pitchbook.com/profiles/investor/510740-11#overview',
    crunchbase:
      'https://www.crunchbase.com/organization/nottingham-unlimited-ventures-llc',
  },
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export type NavItem =
  | NavLink
  | {
      label: string;
      children: readonly NavLink[];
    };

/** Views dropdown — Read stays here; Listen is also a top-level header title. */
export const viewsNavChildren: readonly NavLink[] = [
  { label: 'Read', href: '/views' },
  { label: 'Listen', href: '/listen' },
];

export const nav: readonly NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Venture Studio', href: '/innovatenow' },
  { label: 'Listen', href: '/listen' },
  {
    label: 'Views',
    children: viewsNavChildren,
  },
];

export function isNavGroup(
  item: NavItem,
): item is Extract<NavItem, { children: readonly NavLink[] }> {
  return 'children' in item;
}

export function mailtoConnect(subject: string = site.connectSubject) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
