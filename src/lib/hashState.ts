import { useSyncExternalStore } from 'react';
import type { Filter } from '../types.ts';

function subscribe(callback: () => void) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

const getHash = () => location.hash;

function parse(hash: string): Filter {
  const params = new URLSearchParams(hash.slice(1));
  return {
    status: params.get('status') || 'waiting',
    tag: params.get('tag'),
  };
}

// Filter state lives in the URL hash (#status=waiting&tag=books).
export function useHashState(): Filter {
  return parse(useSyncExternalStore(subscribe, getHash));
}

export function href(state: Filter, patch: Partial<Filter>): string {
  const merged = { ...state, ...patch };
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(merged)) if (v) params.set(k, v);
  return '#' + params;
}
