// Site-wide settings. Edit these first.
// TODO(Erik): replace the placeholder values below with your real details.

export const SITE = {
  name: 'Erik Das',
  title: 'Erik Das · Engineering portfolio',
  description: 'Engineering projects, experiments, and writing by Erik Das.',
  url: 'https://erikdas.ca',
  // Short line shown under your name on the home page.
  tagline: 'Engineer who likes building things. (Placeholder tagline)',
  location: 'Canada',
};

// Links shown in the footer and on the About page. Remove any you don't want.
export const SOCIALS: { label: string; href: string }[] = [
  { label: 'GitHub', href: 'https://github.com/AToxicAlpaca' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' }, // TODO(Erik): your profile URL
  { label: 'Email', href: 'mailto:hello@erikdas.ca' }, // TODO(Erik): your real address
];

// Top navigation.
export const NAV = [
  { label: 'Projects', href: '/projects/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'About', href: '/about/' },
];
