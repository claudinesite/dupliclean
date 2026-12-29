import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {ALL_FIELDS_GROUP, defineArrayMember, defineField, defineType} from 'sanity'
import {legalPages} from '../sections'

const body = (name: string, title: string, group: string) => defineField({
  name, title, type: 'array', group,
  of: [defineArrayMember({
    type: 'block',
    styles: [
      {title: 'Paragraphe', value: 'normal'},
      {title: 'Titre de section', value: 'h2'},
      {title: 'Sous-titre', value: 'h3'},
    ],
    lists: [{title: 'Liste à puces', value: 'bullet'}],
    marks: {
      decorators: [
        {title: 'Gras', value: 'strong'},
        {title: 'Italique', value: 'em'},
        {title: 'Code', value: 'code'},
      ],
      annotations: [defineArrayMember({
        name: 'link', title: 'Lien', type: 'object',
        fields: [defineField({name: 'href', title: 'Adresse', type: 'url',
          validation: rule => rule.required().uri({allowRelative: true, scheme: ['http', 'https', 'mailto']})})],
      })],
    },
  })],
  validation: rule => rule.required().min(1).error('Le texte est obligatoire dans les deux langues.'),
})

export const legalTypes = legalPages.map(page => defineType({
  name: page.type,
  title: page.title,
  type: 'document',
  icon: DocumentTextIcon,
  groups: [
    {name: 'fr', title: '🇫🇷 Français', default: true},
    {name: 'en', title: '🇬🇧 Anglais'},
    {...ALL_FIELDS_GROUP, hidden: true},
  ],
  fields: [
    defineField({name: 'title', title: 'Document', type: 'string', hidden: true}),
    body('bodyFr', 'Texte français', 'fr'),
    body('bodyEn', 'Texte anglais', 'en'),
  ],
  preview: {prepare: () => ({title: page.title})},
}))
