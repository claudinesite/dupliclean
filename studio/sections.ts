/** The sections of the home page, in the order visitors see them. */
export const sections = [
  {key: 'hero', type: 'siteHero', title: 'Haut de page', description: 'Le grand titre, le téléphone, les boutons et le menu.'},
  {key: 'stats', type: 'siteStats', title: 'Présentation', description: 'Le grand texte sur fond cuivre et les chiffres en dessous.'},
  {key: 'benefits', type: 'siteBenefits', title: 'Fonctionnalités', description: 'Ce que fait l’application, avec la capture d’écran.'},
  {key: 'steps', type: 'siteSteps', title: 'Comment ça marche', description: 'Les étapes pour utiliser l’application.'},
  {key: 'sources', type: 'siteSources', title: 'Sources de fichiers', description: 'Téléphone, OneDrive, Dropbox, MEGA…'},
  {key: 'data', type: 'siteData', title: 'Données personnelles', description: 'L’historique, les données et les autorisations.'},
  {key: 'faq', type: 'siteFaq', title: 'Questions fréquentes', description: 'Les questions et leurs réponses.'},
  {key: 'download', type: 'siteDownload', title: 'Téléchargement', description: 'L’invitation à installer l’application et le lien Google Play.'},
  {key: 'footer', type: 'siteFooter', title: 'Bas de page', description: 'Le slogan, le copyright et les noms des liens.'},
] as const

export const legalPages = [
  {type: 'privacyPolicy', title: 'Politique de confidentialité'},
  {type: 'termsOfUse', title: 'Conditions d’utilisation'},
  {type: 'dataDeletion', title: 'Suppression des données'},
  {type: 'thirdPartyLicenses', title: 'Licences tierces'},
] as const

export const languages = [
  {id: 'fr', title: 'Français', flag: '🇫🇷', suffix: ''},
  {id: 'en', title: 'Anglais', flag: '🇬🇧', suffix: '-en'},
] as const

export type Section = (typeof sections)[number]
export type Language = (typeof languages)[number]

export const documentId = (section: Section, language: Language) => `section-${section.key}${language.suffix}`
export const singletonId = (section: Section, language: Language) => `${section.key}${language.suffix}`
