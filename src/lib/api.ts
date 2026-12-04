import type { Wish } from '../types.ts';

// Relative URL so it works under a GitHub Pages project path (/<repo>/).
const API_URL = 'api/wishes.json';

export async function fetchWishes(): Promise<Wish[]> {
  const r = await fetch(API_URL);
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  const payload = await r.json();
  return payload.wishes;
}
