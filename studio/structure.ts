import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {HomeIcon} from '@sanity/icons/Home'
import type {StructureResolver} from 'sanity/structure'
import {languages, legalPages, sections, singletonId} from './sections'
import {Welcome} from './welcome'

/** One entry per section, with its two languages side by side. */
export const structure: StructureResolver = S => S.list().title('Mon site').items([
  S.listItem().id('accueil').title('Accueil').icon(HomeIcon)
    .child(S.component().id('accueil').title('Accueil').component(Welcome)),
  S.divider().title('Page d’accueil'),
  ...sections.map(section => S.listItem().id(section.key).title(section.title).icon(DocumentTextIcon).child(
    S.list().id(section.key).title(section.title).items(languages.map(language =>
      S.listItem().id(language.id).title(language.title).icon(() => language.flag)
        .singleton(singletonId(section, language)))),
  )),
  S.divider().title('Pages légales'),
  ...legalPages.map(page => S.listItem().id(page.type).title(page.title).icon(DocumentTextIcon).singleton(page.type)),
])
