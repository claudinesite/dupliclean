import fallbackEn from '../content/fallback/en.json';
import fallbackFr from '../content/fallback/fr.json';
import { toPicture } from './images';
import { safeLink } from './links';
import { querySanity } from './sanity';
import type { HomeContent, Lang, SectionKey } from './types';

const FALLBACK = { fr: fallbackFr, en: fallbackEn } as Record<Lang, HomeContent>;
const SECTIONS = Object.keys(fallbackFr) as SectionKey[];
const documentId = (key: SectionKey, lang: Lang) => `section-${key}${lang === 'en' ? '-en' : ''}`;

// The Google Play link is edited once, in the French document.
const HOME_QUERY = `{
  "sections": *[_id in $ids],
  "playStoreUrl": *[_id == "section-download"][0].playStoreUrl
}`;

type RawSection = Record<string, any> & { _id: string };
interface HomeResult { sections: RawSection[]; playStoreUrl?: string }

/** A list entry is shown once its main text is filled in. */
const isComplete = (item: Record<string, unknown>) =>
  ['title', 'question', 'value'].some(field => typeof item[field] === 'string' && (item[field] as string).trim());

function readSection(raw: RawSection) {
  const section: Record<string, any> = { ...raw, mainImage: toPicture(raw.mainImage, 1400) };
  if (Array.isArray(raw.items)) {
    section.items = raw.items.filter(isComplete)
      .map(item => ({ ...item, image: toPicture(item.image, 256) }));
  }
  return section;
}

/** Combines what is published in Sanity with the copy kept in the repository. */
export function buildHomeContent(result: HomeResult | null, lang: Lang): HomeContent {
  const fallback = FALLBACK[lang];
  const content = Object.fromEntries(SECTIONS.map(key => {
    const raw = result?.sections.find(section => section._id === documentId(key, lang));
    if (!raw) return [key, fallback[key]];
    // A published section is used as is: emptying a field removes it from the page.
    const section = readSection(raw);
    if ('items' in fallback[key]) section.items ??= [];
    return [key, section];
  })) as unknown as HomeContent;

  // These elements are part of the design and always need a value.
  content.hero.mainImage ??= fallback.hero.mainImage;
  content.benefits.mainImage ??= fallback.benefits.mainImage;
  content.download.playStoreUrl =
    safeLink(result?.playStoreUrl) ?? safeLink(content.download.playStoreUrl) ?? fallback.download.playStoreUrl;
  return content;
}

export async function loadHome(lang: Lang) {
  try {
    const result = await querySanity<HomeResult>(HOME_QUERY, { ids: SECTIONS.map(key => documentId(key, lang)) });
    return { content: buildHomeContent(result, lang), live: true };
  } catch (error) {
    console.warn('[Sanity] Home page uses the saved copy:', (error as Error).message);
    return { content: buildHomeContent(null, lang), live: false };
  }
}

/** Vercel keeps a page for 30 s, then refreshes it in the background. */
export function setCache(headers: Headers, live: boolean) {
  headers.set('Cache-Control', live
    ? 'public, max-age=0, s-maxage=30, stale-while-revalidate=60'
    : 'public, max-age=0, s-maxage=10');
  headers.set('X-DupliClean-Content', live ? 'sanity' : 'fallback');
}
