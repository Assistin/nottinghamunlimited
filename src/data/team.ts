import { authors } from './authors';

export type Person = {
  name: string;
  role: string;
  image: string;
  linkedin: string;
  x?: string;
  bio?: string;
};

export const partners: Person[] = [
  {
    name: 'John Nottingham',
    role: 'Managing Partner',
    image: '/images/team/john.png',
    linkedin: authors['John Nottingham'].linkedin,
    bio: 'Co-founder focused on company-building, product innovation, and long-horizon venture partnerships.',
  },
  {
    name: 'Bill Nottingham',
    role: 'Managing Partner',
    image: '/images/team/bill.png',
    linkedin: authors['Bill Nottingham'].linkedin,
    x: authors['Bill Nottingham'].x,
    bio: 'Co-founder bridging design, commercialization, and strategic capital for category-defining teams.',
  },
  {
    name: 'Alison Nottingham',
    role: 'Managing Partner',
    image: '/images/team/alison.png',
    linkedin: authors['Alison Nottingham'].linkedin,
    bio: 'Co-founder advancing portfolio storytelling, applied innovation research, and founder relationships.',
  },
];

export const advisors: Person[] = [
  {
    name: 'Kevin Murphy',
    role: 'Advisor',
    image: '/images/advisors/kevin-murphy.png',
    linkedin: 'https://www.linkedin.com/in/kevin-murphy-67454b102',
  },
  {
    name: 'Lee Zapis',
    role: 'Advisor',
    image: '/images/advisors/lee-zapis.png',
    linkedin: 'https://www.linkedin.com/in/leezapis',
  },
  {
    name: 'Sam Williams',
    role: 'Advisor',
    image: '/images/advisors/sam-williams.png',
    linkedin: 'https://www.linkedin.com/in/samwilly54',
  },
  {
    name: 'Steve McKnight',
    role: 'Advisor',
    image: '/images/advisors/steve-mcknight.png',
    linkedin: 'https://www.linkedin.com/in/steve-mcknight-41a925a',
  },
  {
    name: 'Virginia Stewart',
    role: 'Advisor',
    image: '/images/advisors/virginia-stewart.png',
    linkedin: 'https://www.linkedin.com/in/virginiaicestewart',
  },
  {
    name: 'Scott Colosimo',
    role: 'Advisor',
    image: '/images/advisors/scott-colosimo.png',
    linkedin: 'https://www.linkedin.com/in/scottdigital',
  },
  {
    name: 'Pierre Tannoux',
    role: 'Advisor',
    image: '/images/advisors/pierre-tannoux.png',
    linkedin: 'https://www.linkedin.com/in/pierretannoux',
  },
  {
    name: 'Wolf Starr',
    role: 'Advisor',
    image: '/images/advisors/wolf-starr.png',
    linkedin: 'https://www.linkedin.com/in/twstarr',
  },
  {
    name: 'Bob Campana',
    role: 'Advisor',
    image: '/images/advisors/bob-campana.png',
    linkedin: 'https://www.linkedin.com/in/bcampana',
  },
];
