import { useSyncExternalStore } from 'react';
import { filterSearch, readFilters, type Filters, type View } from './review';

const changed = 'math4ai:review-location';

function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener);
  window.addEventListener('pageshow', listener);
  window.addEventListener(changed, listener);
  return () => {
    window.removeEventListener('popstate', listener);
    window.removeEventListener('pageshow', listener);
    window.removeEventListener(changed, listener);
  };
}

function snapshot() {
  if (!location.search && /^#chapter-\d/.test(location.hash)) return '?view=chapter';
  return location.search;
}

export function useReviewLocation(fallback: View) {
  return readFilters(useSyncExternalStore(subscribe, snapshot, () => ''), fallback);
}

export function updateReviewLocation(filters: Filters) {
  history.replaceState(history.state, '', location.pathname + filterSearch(filters));
  window.dispatchEvent(new Event(changed));
}
