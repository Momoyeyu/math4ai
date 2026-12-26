import { filterSearch, readFilters, scopeOf, type Filters, type Scope } from './review.ts';
import { sitePath } from './site-paths.ts';

const preference = 'math4ai:v1:scope';
const changed = 'math4ai:review-location';

export function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener);
  window.addEventListener('pageshow', listener);
  window.addEventListener(changed, listener);
  return () => {
    window.removeEventListener('popstate', listener);
    window.removeEventListener('pageshow', listener);
    window.removeEventListener(changed, listener);
  };
}

export function snapshot(): string {
  const params = new URLSearchParams(location.search);
  const period = scopeOf(document.body.dataset.period ?? null);
  let scope = scopeOf(params.get('scope'));
  if (location.hash.startsWith('#chapter-') && !params.has('view')) params.set('view', 'chapter');
  if (!scope && /^#chapter-\d/.test(location.hash)) scope = 'all';
  if (!scope) {
    try { scope = scopeOf(localStorage.getItem(preference)); } catch { /* URL is sufficient. */ }
  }
  if (period && scope !== 'all') scope = period;
  params.set('scope', scope ?? 'pre');
  return '?' + params.toString();
}

// A bare URL must keep its original range when the user navigates back
// after choosing a different range on another page. Keep legacy anchors, too.
export function pinInitialScope() {
  const initial = readFilters(snapshot()).scope;
  const url = new URL(location.href);
  if (url.searchParams.get('scope') !== initial) {
    url.searchParams.set('scope', initial);
    history.replaceState(history.state, '', url);
  }
}

export function updateReviewLocation(filters: Filters, push = false) {
  const url = location.pathname + filterSearch(filters);
  if (push) history.pushState(null, '', url);
  else history.replaceState(history.state, '', url);
  window.dispatchEvent(new Event(changed));
}

export function scopedPath(path: string, scope: Scope) {
  return sitePath(path) + '?scope=' + scope;
}

export function changeScope(scope: Scope) {
  const { page, period } = document.body.dataset;
  const filters = readFilters(snapshot(), page === 'problem' ? 'chapter' : 'path');
  if (scope === filters.scope) return;
  try { localStorage.setItem(preference, scope); } catch { /* Storage may be disabled. */ }
  if (page === 'home') {
    updateReviewLocation({ ...filters, scope }, true);
  } else if (page === 'problem' && scope !== 'all' && period !== scope) {
    // Leave the detail page instead of showing a question excluded by the new scope.
    location.assign(sitePath() + filterSearch({ ...filters, scope, query: '', level: 0, todo: false }));
  } else if (period && scope !== 'all' && period !== scope) {
    location.assign(scopedPath(page === 'card' ? '/cards/' : '/common/', scope));
  } else {
    const params = new URLSearchParams(location.search);
    params.set('scope', scope);
    history.pushState(null, '', location.pathname + '?' + params.toString() + location.hash);
    window.dispatchEvent(new Event(changed));
  }
}
