/** Outline icons of the features, by Sanity item key. New features get the default one. */
export const BENEFIT_ICONS: Record<string, string> = {
  'item-1': '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
  'item-2': '<rect x="2" y="2" width="15" height="15" rx="2"/><rect x="7" y="7" width="15" height="15" rx="2"/><path d="m8 19 5-6 3 3 2-2 3 5"/>',
  'item-3': '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1"/><path d="m4 18 6-7 4 4 3-3 4 6"/>',
  'item-4': '<path d="m12 2 9 4v6c0 5-9 10-9 10S3 17 3 12V6l9-4Z"/><path d="m8 12 3 3 5-6"/>',
};
export const DEFAULT_ICON = '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>';
export const CHOICE_ICON = '<circle cx="9" cy="6" r="4"/><path d="M2 21v-4a7 7 0 0 1 11-6"/><circle cx="17" cy="17" r="6"/><path d="m14 17 2 2 4-4"/>';

/** Existing anchors, kept so that shared links go on working. */
export const BENEFIT_ANCHORS: Record<string, string> = {
  'item-1': 'avantage-detection',
  'item-2': 'avantage-photos-similaires',
  'item-3': 'avantage-fichiers-a-trier',
  'item-4': 'avantage-vos-donnees',
};
