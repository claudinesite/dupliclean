import fallback from '../content/fallback/legal.json';
import { legalPath, SITE_URL } from './links';
import { querySanity } from './sanity';
import type { Block, Lang, Span } from './types';

interface LegalPage {
  id: string;
  title: Record<Lang, string>;
  headline: Record<Lang, [string, string]>;
}

/** The addresses never change: Google Play links to them. */
export const LEGAL_PAGES = {
  'privacy-policy': {
    id: 'privacyPolicy',
    title: { fr: 'Politique de confidentialité', en: 'Privacy policy' },
    headline: { fr: ['Votre vie privée.', 'En toute clarté.'], en: ['Your privacy.', 'In plain English.'] },
  },
  'terms-of-use': {
    id: 'termsOfUse',
    title: { fr: 'Conditions d’utilisation', en: 'Terms of use' },
    headline: { fr: ['Les règles du jeu.', 'En toute simplicité.'], en: ['Using DupliClean.', 'The terms explained.'] },
  },
  'data-deletion': {
    id: 'dataDeletion',
    title: { fr: 'Gestion et suppression des données', en: 'Data management and deletion' },
    headline: { fr: ['Vos données.', 'Vos décisions.'], en: ['Your data.', 'Your decisions.'] },
  },
  'third-party-licenses': {
    id: 'thirdPartyLicenses',
    title: { fr: 'Licences tierces', en: 'Third-party licenses' },
    headline: { fr: ['Licences tierces.', 'Third-party licenses.'], en: ['Third-party software.', 'Licenses and notices.'] },
  },
} satisfies Record<string, LegalPage>;

export type LegalSlug = keyof typeof LEGAL_PAGES;
export const LEGAL_SLUGS = Object.keys(LEGAL_PAGES) as LegalSlug[];
export const isLegalSlug = (slug: string | undefined): slug is LegalSlug => !!slug && Object.hasOwn(LEGAL_PAGES, slug);

export interface LegalBody { bodyFr: Block[]; bodyEn: Block[] }

export async function loadLegal(slug: LegalSlug): Promise<{ body: LegalBody; live: boolean }> {
  try {
    const body = await querySanity<LegalBody | null>('*[_id == $id][0]{bodyFr, bodyEn}', { id: LEGAL_PAGES[slug].id });
    if (!body?.bodyFr?.length || !body.bodyEn?.length) throw new Error('incomplete document');
    return { body, live: true };
  } catch (error) {
    console.warn(`[Sanity] ${slug} uses the saved copy:`, (error as Error).message);
    return { body: fallback[slug] as LegalBody, live: false };
  }
}

export const blockText = (block: Block) => (block.children ?? []).map(child => child.text ?? '').join('');

export function headingId(block: Block, lang: Lang) {
  const slug = blockText(block).trim().toLocaleLowerCase('fr-CA')
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-').replace(/^-|-$/g, '');
  return `${lang}-${slug}`;
}

export const contents = (blocks: Block[], lang: Lang) => blocks
  .filter(block => block.style === 'h2' && !block.listItem)
  .map(block => ({ id: headingId(block, lang), label: blockText(block) }));

/** Reads the date from the "Last updated" line of the document. */
export function lastUpdated(blocks: Block[], lang: Lang) {
  const pattern = lang === 'en' ? /Last updated:\s*(.+)/i : /Dernière mise à jour\s*:\s*(.+)/i;
  return blocks.map(block => pattern.exec(blockText(block))?.[1].trim()).find(Boolean);
}

/** Groups consecutive bullets so that they share one list. */
export function groupBlocks(blocks: Block[]) {
  const groups: ({ type: 'list'; items: Block[] } | { type: 'block'; block: Block })[] = [];
  for (const block of blocks) {
    if (block._type !== 'block' || !blockText(block).trim()) continue;
    const last = groups.at(-1);
    if (!block.listItem) groups.push({ type: 'block', block });
    else if (last?.type === 'list') last.items.push(block);
    else groups.push({ type: 'list', items: [block] });
  }
  return groups;
}

const EMAIL = /((?<![\w.%+@-])[\w%+-]+(?:\.[\w%+-]+)*@(?:[a-z\d-]+\.)+[a-z]{2,}(?![\w@-]))/gi;

/** Finds the link of a span, or makes the e-mail addresses it contains clickable. */
export function spanParts(span: Span, block: Block, lang: Lang): { text: string; href?: string }[] {
  const text = span.text ?? '';
  const link = block.markDefs?.find(def => def._type === 'link' && span.marks?.includes(def._key));
  if (link) return [{ text, href: legalLink(link.href, lang) }];
  if (span.marks?.includes('code')) return [{ text }];
  return text.split(EMAIL).filter(Boolean)
    .map(part => (part.search(EMAIL) === 0 ? { text: part, href: `mailto:${part}` } : { text: part }));
}

function legalLink(href = '', lang: Lang) {
  if (!/^(https?:\/\/|mailto:|#|\/(?![/\\]))/i.test(href) || /[\s\\]/.test(href)) return undefined;
  const local = href.startsWith(`${SITE_URL}/`) ? href.slice(SITE_URL.length) : href;
  const document = /^\/([\w-]+)\.html(.*)$/.exec(local);
  return document && isLegalSlug(document[1]) ? legalPath(document[1], lang) + document[2] : local;
}
