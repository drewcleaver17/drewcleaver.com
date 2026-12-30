// Public identity only. Keep credentials and private notes out of this file.
const address = { city: 'Austin', region: 'Texas', country: 'USA' } as const;
export const profile = {
  name: 'Drew Cleaver',
  givenName: 'Drew',
  familyName: 'Cleaver',
  initials: 'DC',
  location: `${address.city}, ${address.region}`,
  contactLocation: `${address.city}, ${address.region}, ${address.country}`,
  address,
  birthdayMonthDay: '--0717', // vCard 4.0 month/day only; no birth year.
  roles: 'Strategic Accounts & Business Development',
  website: 'https://drewcleaver.com',
  portrait: '/images/drew-cleaver.jpg?v=5f101fe9df62',
  shareImage: '/images/drew-cleaver-share.jpg?v=1d0463dbb778',
  email: 'drew@drewcleaver.com',
  bookingUrl: 'https://calendly.com/drewcleaver',
  linkedinUrl: 'https://www.linkedin.com/in/drewcleaver',
  instagramUrl: 'https://www.instagram.com/drew.cleaver/',
  githubUrl: 'https://github.com/drewcleaver17',
  inquiryEndpoint: 'https://formspree.io/f/xqabokqn',
  contactFile: '/drew-cleaver.vcf',
  // First 12 characters of the PDF's SHA-256; refresh whenever the file changes.
  resumeFile: '/Drew-Cleaver-Resume.pdf?v=e341136fe992',
  description: 'Strategic accounts and business development in Austin, Texas. I sold over $75 million in oilfield services and co-founded Higher Hangers.',
} as const;

// Saved contact links. The résumé remains on the website, outside this card.
export const contactLinks = [
  { label: 'Website', url: profile.website },
  { label: 'LinkedIn', url: profile.linkedinUrl },
  { label: 'Instagram', url: profile.instagramUrl },
  { label: 'Schedule a conversation', url: profile.bookingUrl },
  { label: 'Send an inquiry', url: new URL('/contact/', profile.website).href },
  { label: 'About Drew', url: new URL('/about/', profile.website).href },
  { label: 'GitHub', url: profile.githubUrl },
] as const;
