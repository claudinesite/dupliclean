import {frFRLocale} from '@sanity/locale-fr-fr'
import {defineConfig, defineSingleton} from 'sanity'
import {structureTool} from 'sanity/structure'
import {schemaTypes} from './schemas'
import {documentId, languages, legalPages, sections, singletonId} from './sections'
import {structure} from './structure'

export default defineConfig({
  name: 'dupliclean',
  title: 'DupliClean',
  projectId: '89363tcz',
  dataset: 'production',
  basePath: '/',
  plugins: [frFRLocale(), structureTool({name: 'contenu', title: 'Modifier le site', structure})],
  schema: {types: schemaTypes},
  releases: {enabled: false},
  scheduledPublishing: {enabled: false},
  document: {
    // Every document has a fixed place on the site: it can be edited, not duplicated.
    singletons: [
      ...sections.flatMap(section => languages.map(language => defineSingleton({
        id: singletonId(section, language),
        documentId: documentId(section, language),
        schemaType: section.type,
        title: `${section.title} · ${language.title}`,
      }))),
      ...legalPages.map(page => defineSingleton({id: page.type, documentId: page.type, schemaType: page.type, title: page.title})),
    ],
    actions: actions => actions.filter(action => !['delete', 'duplicate', 'unpublish'].includes(action.action ?? '')),
  },
})
