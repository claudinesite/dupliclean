import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { parseHTML } from 'linkedom';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { documentId, languages, sections } from '../studio/sections';
import { buildHomeContent, loadHome } from '../src/lib/content';
import { loadLegal, LEGAL_SLUGS, spanParts } from '../src/lib/legal';
import { ANCHORS, safeLink } from '../src/lib/links';
import * as sanity from '../src/lib/sanity';
import type { HomeContent, Lang } from '../src/lib/types';
import Home from '../src/views/Home.astro';
import Legal from '../src/views/Legal.astro';

const query = vi.spyOn(sanity, 'querySanity');
const image = { asset: { _ref: 'image-abc123-800x600-png' }, alt: 'Mon image', crop: { top: 0.5, bottom: 0, left: 0, right: 0 } };

beforeEach(() => { vi.spyOn(console, 'warn').mockImplementation(() => {}); });
afterEach(() => { query.mockReset(); });

async function render(component: any, props: Record<string, any>) {
  const container = await AstroContainer.create();
  return parseHTML(await container.renderToString(component, { props, partial: false })).document;
}
const renderHome = (content: HomeContent, lang: Lang = 'fr') => render(Home, { content, lang });
const published = (...docs: Record<string, any>[]) =>
  ({ sections: docs as any, playStoreUrl: 'https://play.google.com/store/apps/details?id=test' });

test('the Studio and the site agree on document ids', async () => {
  query.mockRejectedValue(new Error('offline'));
  for (const language of languages) {
    await loadHome(language.id);
    expect(query.mock.lastCall?.[1].ids).toEqual(sections.map(section => documentId(section, language)));
  }
});

test('every page renders from the saved copy when Sanity is unreachable', async () => {
  query.mockRejectedValue(new Error('offline'));
  for (const lang of ['fr', 'en'] as const) {
    const { content, live } = await loadHome(lang);
    const document = await renderHome(content, lang);
    expect(live).toBe(false);
    expect(document.documentElement.lang).toBe(lang);
    expect(document.querySelectorAll('.faq-list details').length).toBe(8);
    for (const slug of LEGAL_SLUGS) {
      const legal = await loadLegal(slug);
      const page = await render(Legal, { slug, body: legal.body, lang });
      expect(page.querySelectorAll('.legal-prose h3').length).toBeGreaterThan(1);
      for (const link of page.querySelectorAll('.contents nav a')) {
        expect(page.getElementById(link.getAttribute('href')!.slice(1)), link.textContent!).toBeTruthy();
      }
    }
  }
});

test('lists can grow, shrink and be reordered', async () => {
  const content = buildHomeContent(published(
    { _id: 'section-benefits', titleLead: 'Titre', items: [
      { _key: 'item-2', title: 'Deuxième' }, { _key: 'new', title: 'Nouvelle', menuLabel: 'Court', image }, { _key: 'empty' },
    ] },
    { _id: 'section-steps', titleLead: 'Étapes', items: ['item-3', 'item-1', 'item-2', 'four'].map(_key => ({ _key, title: _key })) },
  ), 'fr');
  const document = await renderHome(content);
  expect([...document.querySelectorAll('.benefit-nav a')].map(link => link.textContent)).toEqual(['01Deuxième', '02Court']);
  expect(document.querySelector('.poster-grid article')!.id).toBe('avantage-photos-similaires');
  expect(document.querySelectorAll('.steps > article').length).toBe(4);
  expect(document.querySelector('.steps > article:first-child .visual-keep')).toBeTruthy();
});

test('an emptied field disappears instead of showing an old text', async () => {
  const content = buildHomeContent(published({ _id: 'section-hero', titleLead: 'Bonjour' }), 'fr');
  const document = await renderHome(content);
  expect(document.querySelector('#hero-title')!.textContent).toContain('Bonjour');
  expect(document.querySelector('.reference-subtitle')).toBeNull();
  expect(document.querySelector('.reference-hand')!.getAttribute('src')).toBe('/assets/dupliclean-phone-dashboard-fr.png');
});

test('a hidden section leaves the page along with the links to it', async () => {
  const content = buildHomeContent(null, 'fr');
  const document = await renderHome({ ...content, faq: { ...content.faq, hideSection: true } });
  expect(document.querySelector('#questions')).toBeNull();
  expect(document.querySelector('a[href="#questions"]')).toBeNull();
  for (const [key, anchor] of Object.entries(ANCHORS)) if (key !== 'faq') expect(document.querySelector(anchor), anchor).toBeTruthy();
});

test('images keep the crop chosen in Sanity', () => {
  const content = buildHomeContent(published({ _id: 'section-hero', titleLead: 'x', mainImage: image }), 'fr');
  expect(content.hero.mainImage).toMatchObject({ alt: 'Mon image', width: 800, height: 300 });
  expect(content.hero.mainImage!.url).toContain('rect=0,300,800,300');
});

test('one Google Play link serves both languages', async () => {
  const document = await renderHome(buildHomeContent(published(), 'en'), 'en');
  const links = document.querySelectorAll('a[href="https://play.google.com/store/apps/details?id=test"]');
  expect(links.length).toBe(2);
});

test('edited content cannot inject HTML or unsafe links', async () => {
  const content = buildHomeContent(published({ _id: 'section-faq', titleLead: 'FAQ', items: [
    { _key: 'a', question: '<img src=x onerror=alert(1)>', answer: '<script>alert(1)</script>' },
  ] }), 'fr');
  const document = await renderHome(content);
  expect(document.querySelector('.faq-list img, .faq-list script')).toBeNull();
  expect(safeLink('javascript:alert(1)')).toBeUndefined();
  expect(safeLink('https://dupliclean.ca/data-deletion.html')).toBe('/data-deletion.html');
  const block = { _type: 'block', markDefs: [{ _key: 'l', _type: 'link', href: 'javascript:alert(1)' }] };
  expect(spanParts({ _type: 'span', text: 'lien', marks: ['l'] }, block, 'fr')[0].href).toBeUndefined();
});

test('legal links and addresses are clickable and stay in the same language', () => {
  const block = { _type: 'block', markDefs: [{ _key: 'l', _type: 'link', href: 'https://dupliclean.ca/privacy-policy.html' }] };
  expect(spanParts({ _type: 'span', text: 'ici', marks: ['l'] }, block, 'en')[0].href).toBe('/en/privacy-policy.html');
  expect(spanParts({ _type: 'span', text: 'Écrivez à a@b.ca.' }, block, 'fr'))
    .toEqual([{ text: 'Écrivez à ' }, { text: 'a@b.ca', href: 'mailto:a@b.ca' }, { text: '.' }]);
});
