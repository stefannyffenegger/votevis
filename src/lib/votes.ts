import { getCollection, type CollectionEntry } from 'astro:content';
import { locales, type Locale } from '../i18n/utils';

export interface Vote {
  slug: string;
  data: CollectionEntry<'voteData'>['data'];
  text: Record<Locale, CollectionEntry<'voteText'>>;
}

/** All votes, newest first. Fails the build if any vote lacks a translation. */
export async function getVotes(): Promise<Vote[]> {
  const data = await getCollection('voteData');
  const texts = new Map((await getCollection('voteText')).map((t) => [t.id, t]));

  const orphan = [...texts.keys()].find((id) => !data.some((d) => id.startsWith(`${d.id}/`)));
  if (orphan) throw new Error(`Vote text "${orphan}.md" has no data.json next to it`);

  return data
    .map((entry) => {
      const text = Object.fromEntries(
        locales.map((lang) => {
          const t = texts.get(`${entry.id}/${lang}`);
          if (!t) throw new Error(`Missing translation: src/content/votes/${entry.id}/${lang}.md`);
          return [lang, t];
        }),
      ) as Vote['text'];
      return { slug: entry.id, data: entry.data, text };
    })
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
