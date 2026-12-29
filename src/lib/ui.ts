import type { Lang } from './types';

/** Interface texts that belong to the design and are not edited in Sanity. */
const fr = {
  description: 'Sur Android, OneDrive, Dropbox et MEGA, repérez doublons exacts, photos similaires, fichiers volumineux et captures d’écran. Vous choisissez et confirmez chaque suppression.',
  home: 'DupliClean, accueil',
  openMenu: 'Ouvrir le menu',
  closeMenu: 'Fermer le menu',
  mainNav: 'Navigation principale',
  switchLanguage: 'View this site in English',
  about: 'À propos',
  charts: 'Exemples de résultats, données illustratives',
  stats: 'DupliClean en bref',
  benefitsNav: 'Les avantages DupliClean',
  categories: ['Doublons exacts', 'Photos similaires', 'Fichiers volumineux', 'Captures d’écran'],
  keepFile: 'Je garde ce fichier.',
  selectCopy: 'Je sélectionne cette copie.',
  legalNav: 'Informations officielles',
  pauseAnimation: 'Mettre l’animation des arcs en pause',
  resumeAnimation: 'Reprendre l’animation des arcs',
  animation: 'Animation',
  animationPaused: 'Animation en pause',
};

const en: typeof fr = {
  description: 'Find duplicate files, similar photos, large files and screenshots on Android, OneDrive, Dropbox and MEGA. You choose what to remove.',
  home: 'DupliClean home',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  mainNav: 'Main navigation',
  switchLanguage: 'Voir le site en français',
  about: 'About',
  charts: 'Illustrative scan results',
  stats: 'DupliClean at a glance',
  benefitsNav: 'DupliClean features',
  categories: ['Exact duplicates', 'Similar photos', 'Large files', 'Screenshots'],
  keepFile: 'Keep this file.',
  selectCopy: 'Select this copy.',
  legalNav: 'Official information',
  pauseAnimation: 'Pause animation',
  resumeAnimation: 'Resume animation',
  animation: 'Animation',
  animationPaused: 'Animation paused',
};

export const ui: Record<Lang, typeof fr> = { fr, en };
