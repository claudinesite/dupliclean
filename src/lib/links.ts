import type { HomeContent, Lang, SectionKey } from './types';

export const SITE_URL = 'https://dupliclean.ca';

/** The page anchor of each section. The Studio offers the same list. */
export const ANCHORS: Partial<Record<SectionKey, string>> = {
  stats: '#promesse',
  benefits: '#avantages',
  steps: '#fonctionnement',
  sources: '#sources',
  data: '#donnees',
  faq: '#questions',
  download: '#telecharger',
};

/** Accepts web, e-mail and page links. Anything else is ignored. */
export function safeLink(value: string | undefined, lang: Lang = 'fr'): string | undefined {
  if (!value?.trim()) return undefined;
  let url: URL;
  try {
    url = new URL(value.trim(), `${SITE_URL}${homePath(lang)}`);
  } catch {
    return undefined;
  }
  if (!['https:', 'http:', 'mailto:'].includes(url.protocol)) return undefined;
  if (url.origin !== SITE_URL) return url.href;
  // Internal links stay relative, so they also work on preview deployments.
  if (url.hash && url.pathname === homePath(lang)) return url.hash;
  return url.pathname + url.search + url.hash;
}

/** Drops links that lead to a section hidden in the Studio. */
export function sectionLink(value: string | undefined, content: HomeContent, lang: Lang) {
  const href = safeLink(value, lang);
  const hidden = (Object.keys(ANCHORS) as SectionKey[])
    .some(key => ANCHORS[key] === href && content[key].hideSection);
  return hidden ? undefined : href;
}

export const homePath = (lang: Lang) => (lang === 'en' ? '/en/' : '/');
export const legalPath = (slug: string, lang: Lang) => `${homePath(lang)}${slug}.html`;
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'fr' : 'en');
