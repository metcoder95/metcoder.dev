import type { APIRoute } from 'astro';
import { site } from '../../data/site';
import { getPosts } from '../../lib/content';
import { renderOgImage, type OgCard } from '../../lib/og';

export async function getStaticPaths() {
  const pages: { slug: string; card: OgCard }[] = [
    { slug: 'index', card: { title: site.name, eyebrow: 'Software engineer · Speaker · OSS' } },
    { slug: 'resume', card: { title: 'Resume', eyebrow: site.name } },
    { slug: 'talks', card: { title: 'Talks', eyebrow: 'Conference speaking' } },
    { slug: 'blog', card: { title: 'Blog', eyebrow: 'Writing' } },
  ];
  for (const post of await getPosts()) {
    pages.push({ slug: `blog/${post.id}`, card: { title: post.data.title, eyebrow: 'Blog' } });
  }
  return pages.map(({ slug, card }) => ({ params: { slug }, props: card }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(new Uint8Array(await renderOgImage(props as OgCard)), {
    headers: { 'Content-Type': 'image/png' },
  });
