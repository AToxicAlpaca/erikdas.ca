// Site-wide settings. Edit these first.

export const SITE = {
  name: 'Erik Das',
  title: 'Erik Das · Space engineering portfolio',
  description:
    'Erik Das: space engineering student at York University and president of Arbalest Rocketry. Rockets, aerostructures and composites.',
  url: 'https://erikdas.ca',
  // Short line shown under your name on the home page.
  tagline: 'Space engineering student at York University. President of Arbalest Rocketry.',
  location: 'Toronto, Ontario',
};

// Links shown in the footer and on the About page. Remove any you don't want.
export const SOCIALS: { label: string; href: string }[] = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/erik-das-a86345365' },
  { label: 'Arbalest Rocketry', href: 'https://www.arbalestrocketry.ca/' },
  { label: 'GitHub', href: 'https://github.com/AToxicAlpaca' },
  // TODO(Erik): add an email link once you pick the public address, e.g.
  // { label: 'Email', href: 'mailto:you@example.com' },
];

// Top navigation.
export const NAV = [
  { label: 'Projects', href: '/projects/' },
  { label: 'Experience', href: '/#experience' },
  { label: 'About', href: '/about/' },
  { label: 'Blog', href: '/blog/' },
];
