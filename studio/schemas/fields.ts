import {ImageIcon} from '@sanity/icons/Image'
import {ALL_FIELDS_GROUP, defineArrayMember, defineField, type FieldDefinition} from 'sanity'

/** The tabs at the top of each form. "list" takes the name of its content. */
export function tabs(listTitle?: string, {images = true} = {}) {
  return [
    {name: 'texts', title: 'Textes', default: true},
    ...(listTitle ? [{name: 'list', title: listTitle}] : []),
    ...(images ? [{name: 'images', title: 'Image'}] : []),
    {name: 'options', title: 'Options'},
    {...ALL_FIELDS_GROUP, hidden: true},
  ]
}

type Tab = 'texts' | 'list' | 'images' | 'options'
type Settings = {description?: string; required?: boolean; rows?: number}

export const line = (name: string, title: string, group?: Tab, {description, required}: Settings = {}) =>
  defineField({name, title, type: 'string', group, description,
    validation: rule => (required ? rule.required().error('Ce texte est nécessaire.') : rule)})

export const paragraph = (name: string, title: string, group?: Tab, {description, required, rows = 3}: Settings = {}) =>
  defineField({name, title, type: 'text', rows, group, description,
    validation: rule => (required ? rule.required().error('Ce texte est nécessaire.') : rule)})

/** The two-line title shared by most sections. */
export const titleFields = () => [
  line('titleLead', 'Titre, 1re ligne', 'texts', {required: true}),
  line('titleAccent', 'Titre, 2e ligne (en couleur)', 'texts'),
]

export const kicker = () => line('kicker', 'Petit titre au-dessus', 'options', {
  description: 'En majuscules. L’étoile * est ajoutée automatiquement.',
})

export const image = (name: string, title: string, group?: Tab, description?: string) => defineField({
  name, title, type: 'image', group, icon: ImageIcon,
  description: description ?? 'Facultatif. Sans image, le site garde sa présentation habituelle.',
  options: {hotspot: true},
  fields: [
    line('alt', 'Que montre l’image ?', undefined, {description: 'Une courte phrase, lue aux personnes qui ne voient pas l’image.'}),
    line('caption', 'Légende (facultatif)'),
  ],
})

/** A list the editor can extend, shorten and reorder freely. */
export const list = (title: string, fields: FieldDefinition[], preview: {title: string; subtitle?: string}) => defineField({
  name: 'items', title, type: 'array', group: 'list',
  description: 'Cliquez sur une ligne pour la modifier. Glissez-la pour changer l’ordre.',
  of: [defineArrayMember({
    type: 'object', name: 'itemsEntry', title: 'Élément', fields,
    preview: {select: {...preview, ...(fields.some(field => field.name === 'image') ? {media: 'image'} : {})}},
  })],
  validation: rule => rule.required().min(1).error('Gardez au moins un élément.'),
})

/** Page links are picked from a menu, so nobody has to know the anchors. */
const destinations = [
  {title: 'Présentation', value: '#promesse'},
  {title: 'Fonctionnalités', value: '#avantages'},
  {title: 'Comment ça marche', value: '#fonctionnement'},
  {title: 'Sources de fichiers', value: '#sources'},
  {title: 'Données personnelles', value: '#donnees'},
  {title: 'Questions fréquentes', value: '#questions'},
  {title: 'Téléchargement', value: '#telecharger'},
]

export const destination = (name: string, title: string, group?: Tab) =>
  defineField({name, title, type: 'string', group, options: {list: destinations}})

export const hideSection = () => defineField({
  name: 'hideSection', title: 'Masquer cette section du site', type: 'boolean', group: 'options',
  description: 'Le contenu est conservé. À faire en français et en anglais.',
})
