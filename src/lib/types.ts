export type Lang = 'fr' | 'en';

/** An image ready to display, whether it comes from Sanity or from /public. */
export interface Picture {
  url: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

interface Section {
  kicker?: string;
  mainImage?: Picture;
  /** Set in the Studio to take the section off the page. */
  hideSection?: boolean;
}

interface Item {
  _key: string;
  image?: Picture;
}

export interface NavLink { _key?: string; label: string; link: string }

export interface ExampleCard {
  _key?: string;
  title?: string;
  subtitle?: string;
  badge?: string;
  value?: string;
  noteBadge?: string;
  note?: string;
  legendTitle?: string;
  legend?: { _key?: string; label: string; value: string }[];
}

export interface HeroContent extends Section {
  eyebrowLead?: string;
  eyebrowEnd?: string;
  titleLead: string;
  titleAccent?: string;
  titleEnd?: string;
  subtitle?: string;
  primaryButton?: string;
  primaryLink?: string;
  secondaryButton?: string;
  secondaryLink?: string;
  navDiscoverLabel?: string;
  navDownloadLabel?: string;
  navigationLinks?: NavLink[];
  aboutLead?: string;
  aboutBody?: string;
  exampleCards?: ExampleCard[];
  seoDescription?: string;
}

export interface StatsContent extends Section {
  presentationLead: string;
  presentationEnd?: string;
  items: (Item & { value: string; label?: string })[];
}

export interface BenefitsContent extends Section {
  titleLead: string;
  titleAccent?: string;
  navLabel?: string;
  detailsLabel?: string;
  resultsKicker?: string;
  resultsTitleLead?: string;
  resultsTitleEnd?: string;
  resultsDescription?: string;
  resultsButtonLabel?: string;
  resultsButtonLink?: string;
  items: (Item & { title: string; menuLabel?: string; summary?: string; explanation?: string })[];
  choiceTitle?: string;
  choiceDescription?: string;
}

export interface StepsContent extends Section {
  titleLead: string;
  titleAccent?: string;
  intro?: string;
  items: (Item & { title: string; description?: string })[];
}

export interface SourcesContent extends Section {
  titleLead: string;
  titleAccent?: string;
  description?: string;
  fileTypes?: string;
  note?: string;
  items: (Item & { title: string; description?: string; tag?: string })[];
}

export interface DataContent extends Section {
  titleLead: string;
  titleAccent?: string;
  intro?: string;
  buttonLabel?: string;
  buttonLink?: string;
  items: (Item & { title: string; description?: string })[];
}

export interface FaqContent extends Section {
  titleLead: string;
  titleAccent?: string;
  items: { _key: string; question: string; answer?: string }[];
}

export interface DownloadContent extends Section {
  titleLead: string;
  titleAccent?: string;
  description?: string;
  buttonEyebrow?: string;
  buttonLabel?: string;
  playStoreUrl: string;
  availability?: string;
  languages?: string;
}

export interface FooterContent extends Section {
  tagline?: string;
  copyright?: string;
  backToTopLabel?: string;
  privacyLabel?: string;
  termsLabel?: string;
  deletionLabel?: string;
  licensesLabel?: string;
}

export interface HomeContent {
  hero: HeroContent;
  stats: StatsContent;
  benefits: BenefitsContent;
  steps: StepsContent;
  sources: SourcesContent;
  data: DataContent;
  faq: FaqContent;
  download: DownloadContent;
  footer: FooterContent;
}

export type SectionKey = keyof HomeContent;

export interface Span { _type: string; text?: string; marks?: string[] }
export interface Block {
  _type: string;
  style?: string;
  listItem?: string;
  children?: Span[];
  markDefs?: { _key: string; _type: string; href?: string }[] | null;
}
