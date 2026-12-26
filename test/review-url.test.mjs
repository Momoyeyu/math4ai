import assert from 'node:assert/strict';
import { test } from 'node:test';
import { changeScope, pinInitialScope, snapshot } from '../src/lib/review-url.ts';
import { filterSearch, moduleName, moduleThree, readFilters, reviewList } from '../src/lib/review.ts';
import { readdirSync, readFileSync } from 'node:fs';

// Simulate only the parts of History and Location used by the static site.
function browser(t, path, preference = null) {
  const base = new URL('https://momoyeyu.github.io/math4ai/');
  const entries = [new URL(path, base)];
  const dataset = { page: 'home' };
  const env = {
    document: { body: { dataset } },
    history: {
      state: { scroll: 7 },
      replaceState(state, _, url) {
        assert.deepEqual(state, this.state);
        entries[entries.length - 1] = new URL(url, base);
      },
      pushState(_, __, url) { entries.push(new URL(url, base)); }
    },
    localStorage: {
      getItem() { return preference; },
      setItem(_, value) { preference = value; },
    },
    window: new EventTarget(),
  };
  const keys = [...Object.keys(env), 'location'];
  const original = keys.map(k => Object.getOwnPropertyDescriptor(globalThis, k));
  t.after(() => {
    for (const [i, key] of keys.entries()) {
      if (original[i]) Object.defineProperty(globalThis, key, original[i]);
      else delete globalThis[key];
    }
  });
  for (const [key, value] of Object.entries(env)) {
    Object.defineProperty(globalThis, key, { value, configurable: true });
  }
  Object.defineProperty(globalThis, 'location', { configurable: true, get() {
    const current = entries.at(-1);
    return { href: current.href, search: current.search, hash: current.hash, pathname: current.pathname,
      assign(url) { entries.push(new URL(url, base)); } };
  } });
  return { entries, dataset, pref: () => preference };
}

test('unscoped home survives switching period on a detail page and navigating back twice', t => {
  const { entries, dataset, pref } = browser(t, '/math4ai/');
  pinInitialScope();
  assert.equal(entries.length, 1);
  entries.push(new URL('problems/s1-evd/?scope=pre&view=path', entries[0]));
  Object.assign(dataset, { page: 'problem', period: 'pre' });
  changeScope('post');
  assert.equal(pref(), 'post');
  assert.equal(entries.length, 3);
  assert.equal(entries.at(-1).searchParams.get('scope'), 'post');
  entries.pop();
  entries.pop();
  dataset.page = 'home';
  delete dataset.period;
  assert.equal(readFilters(snapshot()).scope, 'pre');
});

test('initial scope respects explicit links, preferences and older chapter fragments', t => {
  const { entries } = browser(t, '/math4ai/?view=stars&level=basic#lesson-s1-pca-centering', 'post');
  pinInitialScope();
  assert.equal(entries[0].searchParams.get('scope'), 'post');
  assert.equal(entries[0].searchParams.get('level'), 'basic');
  assert.equal(entries[0].hash, '#lesson-s1-pca-centering');
  entries.push(new URL('https://momoyeyu.github.io/math4ai/?scope=pre&view=path'));
  pinInitialScope();
  assert.equal(readFilters(snapshot()).scope, 'pre');
  entries.push(new URL('https://momoyeyu.github.io/math4ai/#chapter-3.4'));
  pinInitialScope();
  const filters = readFilters(snapshot());
  assert.equal(filters.scope, 'all');
  assert.equal(filters.view, 'chapter');
  assert.equal(entries.at(-1).hash, '#chapter-3.4');
});

test('the module-three shortcut includes every matching chapter regardless of period', () => {
  const dir = new URL('../src/content/problems/', import.meta.url);
  const problems = readdirSync(dir).filter(n => n.endsWith('.md')).map(n => {
    const md = readFileSync(new URL(n, dir), 'utf8');
    const chapter = md.match(/^chapter: ['"](.+)['"]$/m)[1];
    return { id: n.slice(0, -3), chapter, terms: moduleName(chapter), difficulty: Number(md.match(/^difficulty: (\d)$/m)[1]) };
  });
  const filters = readFilters(filterSearch(moduleThree));
  const chapters = [...new Set(problems.map(p => p.chapter))].map(id => ({ id, title: id }));
  const { sequence } = reviewList(problems, chapters, filters, new Set());
  assert.deepEqual(new Set(sequence), new Set(problems.filter(p => p.chapter.startsWith('3.'))));
  assert.ok(sequence.some(p => p.id === 's33-sheet-32'));
  assert.ok(sequence.some(p => p.id === 's34-gram-exercise'));
  assert.deepEqual(filters, moduleThree);
});
