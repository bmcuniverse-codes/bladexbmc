import { createClient } from '@/lib/supabase/server';

export async function getContent(key?: string) {
  const supabase = await createClient();
  const { data } = await supabase.from('site_content').select('key,value');
  const out: Record<string, any> = {};

  (data || []).forEach((row: any) => {
    out[row.key] = row.value;
  });

  if (key) {
    return out[key];
  }

  return out;
}

export const fallbackContent: Record<string, any> = {
  privacy: [],
  site: {
    name: 'Harbor Grant Network',
    tagline: 'Support that moves communities forward.',
    email: 'support@harborgrant.example',
    phone: '+1 (800) 555-0148',
    address: '120 Harbor Avenue, Community Center',
    logoUrl: '/logo.svg',
  },
  hero: {
    eyebrow: 'Community Grant Support',
    title: 'Practical funding for people, projects, and community progress.',
    text: 'Harbor Grant Network connects eligible members with structured grant support, clear member services, and resources designed around real community needs.',
    primary: 'Explore the program',
    secondary: 'View member account',
  },
  about: {
    title: 'Built around clarity, access, and progress',
    text: 'Our program is designed to make grant information easier to understand and member services easier to navigate. From account support to documentation requests, every part of the experience is organized around a simple promise: help people move forward with confidence.',
    cards: [
      ['Accessible', 'A clear member experience with helpful information at every stage.'],
      ['Responsive', 'A support approach designed around timely communication and practical next steps.'],
      ['Community-led', 'Resources and initiatives shaped around community needs and measurable outcomes.'],
    ],
  },
  mission: {
    title: 'Mission & Vision',
    mission: 'Our mission is to widen access to responsible grant support, practical resources, and community opportunities while treating every member interaction with care and dignity.',
    vision: 'Our vision is a connected network where individuals, families, entrepreneurs, and local initiatives can find the information, support, and resources they need to build sustainable progress.',
    values: ['Clarity', 'Integrity', 'Service', 'Progress'],
  },
  reviews: [
    { name: 'Jordan M.', role: 'Program member', quote: 'The dashboard made it much easier to keep track of my grant information and documents.' },
    { name: 'Amina K.', role: 'Community participant', quote: 'Everything was organized in one place, and I knew exactly where to look for updates.' },
    { name: 'Daniel R.', role: 'Local initiative', quote: 'The support process felt straightforward and the information was easy to follow.' },
  ],
  contact: {
    title: 'Let’s stay connected',
    text: 'Questions about membership, documents, program information, or community initiatives? Reach out through the contact details below.',
  },
  footer: {
    text: 'Grant support, member services, and community resources in one connected experience.',
  },
  navigation: {
    about: 'About',
    mission: 'Mission & Vision',
    reviews: 'Reviews',
    contact: 'Contact',
    account: 'Account',
    login: 'Login / Signup',
    volunteer: 'Volunteer',
    join: 'Join Us',
  },
  theme: {
    primary: '#07111F',
    navy: '#0B1B32',
    blue: '#2D7FF9',
    aqua: '#36C7D8',
    gold: '#E7B85C',
    surface: '#F4F7FB',
  },
};

export function mergeContent(raw: Record<string, any>) {
  return {
    ...fallbackContent,
    ...raw,
    reviews: raw.reviews || fallbackContent.reviews,
  } as Record<string, any>;
}
