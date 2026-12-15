export type AuthorProfile = {
  name: string;
  linkedin: string;
  x?: string;
};

/** Canonical author profiles for Views bylines and About social links. */
export const authors: Record<string, AuthorProfile> = {
  'Bill Nottingham': {
    name: 'Bill Nottingham',
    linkedin: 'https://www.linkedin.com/in/bill-nottingham-innovatenow007/',
    x: 'https://x.com/billnottingham',
  },
  'Alison Nottingham': {
    name: 'Alison Nottingham',
    linkedin: 'https://www.linkedin.com/in/alison-nottingham-a108',
  },
  'John Nottingham': {
    name: 'John Nottingham',
    linkedin: 'https://www.linkedin.com/in/john-nottingham-a359a9a/',
  },
};

export function authorProfile(name: string): AuthorProfile | undefined {
  return authors[name];
}

export function authorLinkedIn(name: string): string | undefined {
  return authors[name]?.linkedin;
}
