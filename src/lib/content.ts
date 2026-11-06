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

const monthYear = (ym: string) =>
  formatDate(new Date(`${ym}-01`), { month: 'short', year: 'numeric' });

export const formatPeriod = ({ start, end }: { start?: string; end?: string }) =>
  [start && monthYear(start), end ? monthYear(end) : 'Present'].filter(Boolean).join(' — ');

/** Experience ordered with current roles first, then by start date. */
export async function getExperience() {
  const jobs = await getCollection('experience');
  const key = (j: CollectionEntry<'experience'>) => j.data.end ?? '9999-99';
  return jobs.sort(
    (a, b) =>
      key(b).localeCompare(key(a)) || (b.data.start ?? '').localeCompare(a.data.start ?? ''),
  );
}

/** Estimated reading time in minutes, at ~220 words per minute. */
export const readingTime = (post: CollectionEntry<'blog'>) =>
  Math.max(1, Math.round((post.body ?? '').split(/\s+/).filter(Boolean).length / 220));
