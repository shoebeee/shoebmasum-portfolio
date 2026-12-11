export type Theme = 'light' | 'dark';

export const siteConfig = {
  name: 'Muhammad Shoeb Al Masum',
  shortName: 'Shoeb Masum',
  title: 'Telecom BSS & Transformation Architect',
  description:
    'Telecom technology professional focused on BSS transformation, solution architecture, digital services and enterprise integration.',
  url: 'https://shoebmasum.me',
  language: 'en',
  // Change this one value to switch the site's default appearance. No UI toggle is rendered.
  theme: 'light' as Theme,
  location: 'Dhaka, Bangladesh',
  email: '', // Add a public email address here if you want it displayed.
  github: 'https://github.com/shoebeee',
  linkedin: 'https://www.linkedin.com/in/muhammad-shoeb-al-masum-51ab5a5/',
  resumeFile: '/resume.pdf',
  showResumeButton: true,
  socialImage: '/og-default.png',
};

export const navigation = [
  { label: 'Profile', href: '/about/' },
  { label: 'Case Studies', href: '/projects/' },
  { label: 'Insights', href: '/blog/' },
  { label: 'Contact', href: '/#contact' },
] as const;

export const footerLinks = [
  ...(siteConfig.email ? [{ label: 'Email', href: `mailto:${siteConfig.email}` }] : []),
  { label: 'GitHub', href: siteConfig.github },
  { label: 'LinkedIn', href: siteConfig.linkedin },
] as const;

export const homeSections = {
  showIntro: true,
  showHighlightedPosts: true,
  showSelectedProjects: true,
  showRecentPosts: true,
};

export const curation = {
  highlightedPosts: 4,
  selectedProjects: 4,
  recentPosts: 3,
};
