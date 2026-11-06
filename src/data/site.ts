export const site = {
  name: 'Carlos Fuentes',
  handle: 'metcoder',
  title: 'Carlos Fuentes — Senior Software Engineer',
  tagline: 'Senior Software Engineer at Auth0 · Node.js open source maintainer',
  description:
    'Carlos Fuentes is a Senior Software Engineer at Auth0 (Okta) and maintainer of Fastify, Undici and Piscina. Talks, writing, and experience.',
  location: 'Amsterdam, Netherlands',
  email: 'me@metcoder.dev',
  bio: [
    'I’m a Senior Software Engineer at Auth0 (Okta), based in Amsterdam. I work on cloud-native architectures, distributed systems, and identity & access management.',
    'Outside of work I help maintain Fastify, Undici, and Piscina — pieces of the Node.js ecosystem that a lot of the web quietly depends on — and I speak at conferences about what I learn along the way.',
  ],
  skills: [
    'Node.js',
    'TypeScript',
    'JavaScript',
    'Distributed systems',
    'Cloud-native',
    'IAM',
    'Developer tooling',
    'DevOps',
  ],
  // Set your Buttondown username to enable the newsletter form.
  newsletter: { buttondownUsername: '' },
} as const;

export const socials = [
  { name: 'GitHub', handle: 'metcoder95', url: 'https://github.com/metcoder95' },
  {
    name: 'LinkedIn',
    handle: 'charlie-fuentes',
    url: 'https://www.linkedin.com/in/charlie-fuentes',
  },
  { name: 'Bluesky', handle: '@metcoder.dev', url: 'https://bsky.app/profile/metcoder.dev' },
  { name: 'X', handle: '@metcoder95', url: 'https://x.com/metcoder95' },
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
] as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Resume', href: '/resume/' },
  { label: 'Talks', href: '/talks/' },
  { label: 'Blog', href: '/blog/' },
] as const;
