import { getCollection, type CollectionEntry } from 'astro:content';

export const formatDate = (
  date: Date,
  opts: Intl.DateTimeFormatOptions = { dateStyle: 'medium' },
) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...opts }).format(date);

/** All posts, newest first. */
export async function getPosts() {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export const latestDelivery = (talk: CollectionEntry<'talks'>) =>
  talk.data.deliveries.reduce((a, b) => (b.date > a.date ? b : a));

/** Talks ordered by their most recent delivery, newest first. */
export async function getTalks() {
  const talks = await getCollection('talks');
  return talks.sort((a, b) => latestDelivery(b).date.valueOf() - latestDelivery(a).date.valueOf());
}

/** Estimated reading time in minutes, at ~220 words per minute. */
export const readingTime = (post: CollectionEntry<'blog'>) =>
  Math.max(1, Math.round((post.body ?? '').split(/\s+/).filter(Boolean).length / 220));
