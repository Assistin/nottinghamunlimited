export const site = {
  name: 'Nottingham Unlimited Ventures',
  shortName: 'NUV',
  legalName: 'NOTTINGHAM UNLIMITED VENTURES, LLC',
  url: 'https://www.nottinghamunlimited.com',
  description:
    'Building transformative businesses through patient capital, proven company-building playbooks, and 53 years of innovation expertise. Invest. Build. Scale.',
  location: 'Cleveland, OH',
  email: 'quinn@nottinghamunlimited.com',
  connectSubject: 'Inquiry from the NUV Website',
  social: {
    linkedin: 'https://www.linkedin.com/company/nottinghamunlimited',
    youtube: 'https://www.youtube.com/@nottinghamunlimited',
    pitchbook: 'https://pitchbook.com/profiles/investor/510740-11#overview',
    crunchbase:
      'https://www.crunchbase.com/organization/nottingham-unlimited-ventures-llc',
  },
} as const;

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Venture Studio', href: '/innovatenow' },
  { label: 'Views', href: '/views' },
] as const;

export function mailtoConnect(subject: string = site.connectSubject) {
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
}
