export const site = {
  name: 'Carlos Fuentes',
  handle: 'metcoder95',
  /** Shown in browser tabs and the RSS feed. */
  brand: 'Metcoder',
  tagline: 'Software engineer, open source enthusiast and speaker.',
  description:
    'Carlos Fuentes is a Senior Software Engineer at Auth0 (Okta) and maintainer of Fastify, Undici and Piscina. Talks, writing and open source.',
  location: 'Amsterdam, Netherlands',
  email: 'me@metcoder.dev',
  bio: [
    'Software Engineer (currently @Okta/Auth0)',
    'Open Source enthusiast. I help maintain Fastify, Undici, Piscina and Node.js. Sometimes speaking at conferences.',
  ],
  // Set your Buttondown username to enable the newsletter form.
  newsletter: { buttondownUsername: '' as string },
} as const;

export const socials = [
  { name: 'GitHub', handle: 'metcoder95', url: 'https://github.com/metcoder95' },
  {
    name: 'LinkedIn',
    handle: 'metcoder',
    url: 'https://www.linkedin.com/in/metcoder/',
  },
  { name: 'Bluesky', handle: '@metcoder.dev', url: 'https://bsky.app/profile/metcoder.dev' },
  // { name: 'X', handle: '@metcoder95', url: 'https://x.com/metcoder95' },
] as const;

export const openSource = [
  {
    name: 'Fastify',
    role: 'Maintainer',
    url: 'https://github.com/fastify/fastify',
    description: 'Fast and low-overhead web framework for Node.js.',
  },
  {
    name: 'Undici',
    role: 'Maintainer',
    url: 'https://github.com/nodejs/undici',
    description: 'HTTP/1.1 and HTTP/2 client powering fetch() in Node.js.',
  },
  {
    name: 'Piscina',
    role: 'Maintainer',
    url: 'https://github.com/piscinajs/piscina',
    description: 'Fast, efficient worker thread pool for Node.js.',
  },
  {
    name: 'Node.js',
    role: 'Maintainer',
    url: 'https://github.com/nodejs/node',
    description: "JavaScript runtime built on Chrome's V8 JavaScript engine.",
  },
] as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Talks', href: '/talks/' },
  { label: 'Blog', href: '/blog/' },
] as const;
