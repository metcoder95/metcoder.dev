import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { site } from '../data/site';

// Satori needs WOFF/TTF (not WOFF2), so read the static @fontsource files.
const fontsDir = join(process.cwd(), 'node_modules/@fontsource');
const font = (pkg: string, file: string) => readFile(join(fontsDir, pkg, 'files', file));

const [serif, serifItalic, sans, sansBold, avatar] = await Promise.all([
  font('newsreader', 'newsreader-latin-500-normal.woff'),
  font('newsreader', 'newsreader-latin-400-italic.woff'),
  font('inter', 'inter-latin-400-normal.woff'),
  font('inter', 'inter-latin-600-normal.woff'),
  readFile(join(process.cwd(), 'src/assets/avatar.jpg')),
]);
const avatarSrc = `data:image/jpeg;base64,${avatar.toString('base64')}`;

// The cat from src/components/Logo.astro, recoloured for the dark card.
const logoSvg = (await readFile(join(process.cwd(), 'src/components/Logo.astro'), 'utf8'))
  .replace(/^---[\s\S]*?---\s*/, '')
  .replace(/currentColor/g, '#f7c9cc')
  .replace(/\s(aria-hidden|focusable|class)=("[^"]*"|\{[^}]*\})/g, '')
  .replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
const logoSrc = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString('base64')}`;

type Node = { type: string; props: Record<string, unknown> };
const h = (type: string, style: Record<string, unknown>, children?: unknown, extra = {}): Node => ({
  type,
  props: { style, children, ...extra },
});

export interface OgCard {
  title: string;
  eyebrow?: string;
  /** Line under the author's name; defaults to the tagline. */
  byline?: string;
}

/** Renders a 1200×630 social card as PNG. */
export async function renderOgImage({ title, eyebrow, byline = site.tagline }: OgCard) {
  const tree = h(
    'div',
    {
      width: 1200,
      height: 630,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '72px 80px',
      backgroundColor: '#27060f',
      color: '#f3e9ea',
      fontFamily: 'Inter',
      borderBottom: '16px solid #84223b',
    },
    [
      h(
        'div',
        {
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          fontFamily: 'Newsreader',
          fontWeight: 500,
          fontSize: 34,
          color: '#f7c9cc',
        },
        [
          h('img', { width: 77, height: 48 }, undefined, { src: logoSrc, width: 77, height: 48 }),
          'Metcoder',
        ],
      ),
      h(
        'div',
        { display: 'flex', flexDirection: 'column', gap: 20 },
        [
          eyebrow &&
            h(
              'div',
              {
                fontFamily: 'Newsreader',
                fontStyle: 'italic',
                fontSize: 32,
                color: '#9bae98',
              },
              eyebrow,
            ),
          h(
            'div',
            {
              fontFamily: 'Newsreader',
              fontWeight: 500,
              fontSize: title.length > 48 ? 64 : 80,
              lineHeight: 1.1,
            },
            title,
          ),
        ].filter(Boolean),
      ),
      h('div', { display: 'flex', alignItems: 'center', gap: 24 }, [
        h(
          'img',
          { width: 72, height: 72, borderRadius: 999, border: '3px solid #f7c9cc' },
          undefined,
          {
            src: avatarSrc,
            width: 72,
            height: 72,
          },
        ),
        h('div', { display: 'flex', flexDirection: 'column' }, [
          h('div', { fontSize: 28, fontWeight: 600 }, site.name),
          h('div', { fontSize: 22, color: '#b49ea2' }, byline),
        ]),
      ]),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Newsreader', data: serif, weight: 500, style: 'normal' },
      { name: 'Newsreader', data: serifItalic, weight: 400, style: 'italic' },
      { name: 'Inter', data: sans, weight: 400, style: 'normal' },
      { name: 'Inter', data: sansBold, weight: 600, style: 'normal' },
    ],
  });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}
