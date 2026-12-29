import { createClient, type QueryParams } from '@sanity/client';

export const PROJECT_ID = '89363tcz';
export const DATASET = 'production';

// Only public, published content is read here, so no token is needed.
const client = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: '2026-11-05',
  perspective: 'published',
  useCdn: true,
  maxRetries: 1,
});

export function querySanity<T>(query: string, params: QueryParams): Promise<T> {
  return client.fetch<T>(query, params, { signal: AbortSignal.timeout(5000) });
}
