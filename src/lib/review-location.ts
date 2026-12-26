import { useSyncExternalStore } from 'react';
import { readFilters, type Scope, type View } from './review';
import { snapshot, subscribe } from './review-url';

export function useReviewLocation(fallback: View, scope: Scope = 'pre') {
  return readFilters(useSyncExternalStore(subscribe, snapshot, () => ''), fallback, scope);
}
