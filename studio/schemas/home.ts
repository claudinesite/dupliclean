import {DocumentTextIcon} from '@sanity/icons/DocumentText'
import {defineArrayMember, defineField, defineType, type FieldDefinition} from 'sanity'
import {sections, type Section} from '../sections'
import {destination, hideSection, image, kicker, line, list, paragraph, tabs, titleFields} from './fields'

const forms: Record<Section['key'], {tabs: ReturnType<typeof tabs>; fields: FieldDefinition[]}> = {
  hero: {
    tabs: tabs(),
    fields: [
      line('titleLead', 'Grand titre, début', 'texts', {description: 'Exemple : Libérez', required: true}),
      line('titleAccent', 'Grand titre, partie en couleur', 'texts', {description: 'Exemple : votre espace.'}),
      line('titleEnd', 'Grand titre, 2e ligne', 'texts', {description: 'Exemple : Simplement.'}),
      line('subtitle', 'Slogan sous le titre', 'texts'),
      line('eyebrowLead', 'Petite phrase au-dessus, début', 'texts'),
      line('eyebrowEnd', 'Petite phrase au-dessus, fin', 'texts'),
      line('aboutLead', 'Texte « À propos », début en foncé', 'texts'),
      paragraph('aboutBody', 'Texte « À propos », suite', 'texts'),
      image('mainImage', 'Photo du téléphone', 'images', 'Une image verticale à fond transparent (PNG) donne le meilleur résultat.'),
      line('primaryButton', '1er bouton, texte', 'options'),
      destination('primaryLink', '1er bouton, mène à', 'options'),
      line('secondaryButton', '2e bouton, texte', 'options'),
      destination('secondaryLink', '2e bouton, mène à', 'options'),
      line('navDiscoverLabel', 'Haut de l’écran : bouton « Découvrir »', 'options'),
      line('navDownloadLabel', 'Haut de l’écran : bouton « Télécharger »', 'options', {description: 'Ouvre Google Play. Le lien se change dans Téléchargement.'}),
      defineField({
        name: 'navigationLinks', title: 'Menu du site', type: 'array', group: 'options',
        of: [defineArrayMember({
          type: 'object', name: 'navigationLink', title: 'Lien',
          fields: [line('label', 'Texte', undefined, {required: true}), destination('link', 'Mène à')],
          preview: {select: {title: 'label'}},
        })],
      }),
      defineField({
        name: 'exampleCards', title: 'Les deux encadrés d’exemple', type: 'array', group: 'options',
        description: 'Des chiffres d’illustration, à droite du téléphone.',
        of: [defineArrayMember({
          type: 'object', name: 'exampleCard', title: 'Encadré',
          fields: [
            line('title', 'Titre', undefined, {required: true}), line('subtitle', 'Sous-titre'), line('value', 'Grand chiffre'),
            line('noteBadge', 'Sous le chiffre, début en couleur'), line('note', 'Sous le chiffre, suite'),
            line('badge', 'Étiquette en haut à droite'), line('legendTitle', 'Titre des lignes du bas'),
            defineField({name: 'legend', title: 'Lignes du bas', type: 'array', validation: rule => rule.max(3),
              of: [defineArrayMember({type: 'object', name: 'legendItem', title: 'Ligne',
                fields: [line('label', 'Nom'), line('value', 'Valeur')], preview: {select: {title: 'label', subtitle: 'value'}}})]}),
          ],
          preview: {select: {title: 'title', subtitle: 'value'}},
        })],
        validation: rule => rule.length(2).error('Il faut deux encadrés.'),
      }),
      paragraph('seoDescription', 'Description pour Google', 'options', {
        description: 'Le court texte affiché sous le nom du site dans Google. Environ 150 caractères.', rows: 2,
      }),
    ],
  },
  stats: {
    tabs: tabs('Chiffres clés'),
    fields: [
      paragraph('presentationLead', 'Grand texte, début', 'texts', {required: true, description: 'Les retours à la ligne s’appliquent sur ordinateur.'}),
      paragraph('presentationEnd', 'Grand texte, suite (plus claire)', 'texts'),
      list('Chiffres clés', [
        line('value', 'Mot ou chiffre', undefined, {required: true, description: 'Exemple : 4 sources'}),
        line('label', 'Explication'), image('image', 'Icône'),
      ], {title: 'value', subtitle: 'label'}),
      image('mainImage', 'Image de la section', 'images'), kicker(), hideSection(),
    ],
  },
  benefits: {
    tabs: tabs('Fonctionnalités'),
    fields: [
      ...titleFields(),
      line('resultsTitleLead', 'À côté de la capture : titre, 1re ligne', 'texts'),
      line('resultsTitleEnd', 'À côté de la capture : titre, 2e ligne', 'texts'),
      paragraph('resultsDescription', 'À côté de la capture : texte', 'texts'),
      line('choiceTitle', 'Encadré vert : titre', 'texts'),
      line('choiceDescription', 'Encadré vert : texte', 'texts'),
      list('Fonctionnalités', [
        line('title', 'Titre', undefined, {required: true}),
        line('summary', 'Résumé en une phrase'), paragraph('explanation', 'Explication'),
        line('menuLabel', 'Nom court pour le sommaire (facultatif)', undefined, {description: 'Vide : le titre est utilisé.'}),
        image('image', 'Icône'),
      ], {title: 'title', subtitle: 'summary'}),
      image('mainImage', 'Capture d’écran de l’application', 'images', 'Une capture verticale de téléphone.'),
      kicker(),
      line('navLabel', 'Titre du sommaire', 'options'), line('detailsLabel', 'Titre de la liste', 'options'),
      line('resultsKicker', 'Petit titre à côté de la capture', 'options'),
      line('resultsButtonLabel', 'Lien à côté de la capture, texte', 'options'),
      destination('resultsButtonLink', 'Lien à côté de la capture, mène à', 'options'),
      hideSection(),
    ],
  },
  steps: {
    tabs: tabs('Étapes'),
    fields: [
      ...titleFields(), paragraph('intro', 'Introduction', 'texts'),
      list('Étapes', [
        line('title', 'Titre', undefined, {required: true}), paragraph('description', 'Explication'),
        image('image', 'Illustration'),
      ], {title: 'title', subtitle: 'description'}),
      image('mainImage', 'Image de la section', 'images'), kicker(), hideSection(),
    ],
  },
  sources: {
    tabs: tabs('Sources'),
    fields: [
      ...titleFields(), paragraph('description', 'Texte', 'texts'),
      line('fileTypes', 'Types de fichiers', 'texts', {description: 'Séparés par des virgules : Photos, Vidéos, Documents'}),
      line('note', 'Petite note en dessous', 'texts'),
      list('Sources', [
        line('title', 'Nom', undefined, {required: true}), line('description', 'Description'),
        line('tag', 'Étiquette', undefined, {description: 'LOCAL ou CLOUD'}), image('image', 'Logo'),
      ], {title: 'title', subtitle: 'description'}),
      image('mainImage', 'Image de la section', 'images'), kicker(), hideSection(),
    ],
  },
  data: {
    tabs: tabs('Informations'),
    fields: [
      ...titleFields(), paragraph('intro', 'Introduction', 'texts'),
      list('Informations', [
        line('title', 'Titre', undefined, {required: true}), paragraph('description', 'Explication'), image('image', 'Icône'),
      ], {title: 'title', subtitle: 'description'}),
      image('mainImage', 'Image de la section', 'images'), kicker(),
      line('buttonLabel', 'Lien, texte', 'options'),
      defineField({name: 'buttonLink', title: 'Lien, adresse', type: 'url', group: 'options',
        validation: rule => rule.uri({allowRelative: true, scheme: ['http', 'https', 'mailto']})}),
      hideSection(),
    ],
  },
  faq: {
    tabs: tabs('Questions'),
    fields: [
      ...titleFields(),
      list('Questions', [
        line('question', 'Question', undefined, {required: true}),
        paragraph('answer', 'Réponse', undefined, {required: true, rows: 5}),
      ], {title: 'question', subtitle: 'answer'}),
      image('mainImage', 'Image de la section', 'images'), kicker(), hideSection(),
    ],
  },
  download: {
    tabs: tabs(),
    fields: [
      ...titleFields(), line('description', 'Phrase sous le titre', 'texts'),
      defineField({name: 'playStoreUrl', title: 'Lien Google Play', type: 'url', group: 'texts',
        description: 'Un seul lien pour tous les boutons, en français et en anglais.',
        hidden: ({document}) => Boolean(document?._id?.endsWith('-en')),
        validation: rule => rule.uri({scheme: ['https']})}),
      line('availability', 'Disponibilité', 'texts'), line('languages', 'Langues de l’application', 'texts'),
      image('mainImage', 'Image de la section', 'images'), kicker(),
      line('buttonEyebrow', 'Bouton, petit texte', 'options'), line('buttonLabel', 'Bouton, texte', 'options'),
    ],
  },
  footer: {
    tabs: tabs(),
    fields: [
      line('tagline', 'Slogan', 'texts'), line('copyright', 'Copyright', 'texts', {description: 'Exemple : © 2026 DupliClean'}),
      image('mainImage', 'Logo', 'images'),
      line('privacyLabel', 'Lien vers la confidentialité', 'options'), line('termsLabel', 'Lien vers les conditions', 'options'),
      line('deletionLabel', 'Lien vers la suppression des données', 'options'), line('licensesLabel', 'Lien vers les licences', 'options'),
      line('backToTopLabel', 'Lien de retour en haut', 'options'),
    ],
  },
}

export const homeTypes = sections.map(section => defineType({
  name: section.type,
  title: section.title,
  type: 'document',
  icon: DocumentTextIcon,
  description: section.description,
  groups: forms[section.key].tabs,
  fields: forms[section.key].fields,
  preview: {
    select: {id: '_id'},
    prepare: ({id}) => ({title: section.title, subtitle: String(id).endsWith('-en') ? 'Anglais' : 'Français'}),
  },
}))
