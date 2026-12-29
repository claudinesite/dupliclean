import { createImageUrlBuilder } from '@sanity/image-url';
import { DATASET, PROJECT_ID } from './sanity';
import type { Picture } from './types';

const builder = createImageUrlBuilder({ projectId: PROJECT_ID, dataset: DATASET });

interface SanityImage {
  asset?: { _ref?: string };
  alt?: string;
  caption?: string;
  crop?: { top: number; bottom: number; left: number; right: number };
}

/** Turns a Sanity image into an optimised URL, keeping the editor's crop. */
export function toPicture(image: SanityImage | undefined, maxWidth: number): Picture | undefined {
  const size = /^image-[a-z\d]+-(\d+)x(\d+)-[a-z]+$/i.exec(image?.asset?._ref ?? '');
  if (!image || !size) return undefined;
  const crop = { top: 0, bottom: 0, left: 0, right: 0, ...image.crop };
  return {
    url: builder.image(image).width(maxWidth).fit('max').auto('format').url(),
    alt: image.alt ?? '',
    caption: image.caption || undefined,
    width: Math.round(Number(size[1]) * (1 - crop.left - crop.right)),
    height: Math.round(Number(size[2]) * (1 - crop.top - crop.bottom)),
  };
}
