import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { buildGroups, filterGroups, filterSearch, lessonNavigation, periodOf, readFilters, reviewList, route } from '../src/lib/review.ts';
import { basicsPeriod, referencePeriod } from '../src/lib/reference.ts';
import { practice } from '../src/lib/practice.ts';

const dir = new URL('../src/content/problems/', import.meta.url);
const lessons = readdirSync(dir).filter(path => path.endsWith('.md')).map(file => {
  const markdown = readFileSync(new URL(file, dir), 'utf8');
  const level = Number(markdown.match(/^difficulty: (\d)$/m)?.[1]);
  const id = file.slice(0, -3);
  const chapter = markdown.match(/^chapter: ['"](.+)['"]$/m)?.[1];
  const title = markdown.match(/^title: (.*)$/m)?.[1];
  const order = Number(markdown.match(/^order: (\d+)$/m)?.[1]);
  return { id, title, chapter, order, difficulty: level, terms: (id + ' ' + title).toLowerCase() };
});
const chapters = ['1', '2', '3.1–3.2', '3.3', '3.4'].map(id => ({ id, title: id, label: id }));
const flat = groups => groups.flatMap(group => group.problems);

test('all lessons keep their prompts, worked steps, sources and self-checks', () => {
  for (const { id, chapter, order, difficulty } of lessons) {
    const markdown = readFileSync(new URL(id + '.md', dir), 'utf8');
    const headings = [...markdown.matchAll(/^## (.+)$/gm)].map(match => match[1]);
    assert.deepEqual(headings, ['题目', '解题过程', '考场自查'], id);
    const steps = [...markdown.matchAll(/^### (\d+)\. /gm)].map(match => Number(match[1]));
    assert.ok(steps.length >= 2, id);
    assert.deepEqual(steps, steps.map((_, i) => i + 1), id);
    assert.match(markdown, /^source: .+PDF 第 .+ 页/m, id);
    assert.ok(chapters.some(item => item.id === chapter), id);
    assert.ok(order > 0 && difficulty >= 1 && difficulty <= 5, id);
  }
});

test('all problems appear exactly once in ascending difficulty, and chapter view is complete', () => {
  const ordered = flat(buildGroups(lessons, chapters, 'stars', 'all'));
  assert.equal(ordered.length, lessons.length);
  assert.deepEqual(ordered.map(p => p.difficulty), lessons.map(p => p.difficulty).sort());
  assert.deepEqual(new Set(flat(buildGroups(lessons, chapters, 'chapter', 'all'))), new Set(lessons));
});

test('every lesson has a distinct self-check with three answers and feedback', () => {
  assert.deepEqual(lessons.map(p => p.id).sort(), Object.keys(practice).sort());
  assert.equal(new Set(Object.values(practice).map(item => item.prompt)).size, lessons.length);
  for (const { id } of lessons) {
    const { prompt, choices, correct, explanation } = practice[id];
    assert.equal(choices.length, 3, id);
    assert.equal(new Set(choices).size, choices.length, id);
    assert.ok(choices[correct]?.trim(), id);
    assert.ok(prompt.trim() && explanation.trim(), id);
  }
});

test('each route question exists once, and complexity increases within each unit', () => {
  const units = buildGroups(lessons, chapters, 'path', 'all');
  const ids = flat(units).map(p => p.id);
  assert.equal(new Set(ids).size, ids.length);
  const pre = buildGroups(lessons, chapters, 'path', 'pre');
  assert.deepEqual(pre.map(group => group.topic), [1, 2, 3, 4, 5, 6]);
  assert.ok(flat(pre).every(item => periodOf(item) === 'pre'));
  assert.ok(flat(pre).some(item => item.id === 's33-sheet-32'));
  assert.ok(flat(pre).some(item => item.id === 's32-degenerate'));
  assert.ok(!flat(pre).some(item => /s34-|s33-adam|s32-newton/.test(item.id)));
  for (const group of units) {
    const levels = group.problems.map(p => p.difficulty);
    assert.deepEqual(levels, [...levels].sort());
    assert.ok(levels[0] <= 2);
  }
  assert.ok(route.every(unit => unit.ids.length > 0));
});

test('a filtered sequence survives navigation, even after solving the current question', () => {
  const filters = { scope: 'pre', view: 'stars', query: 's2-', level: 2, todo: true };
  assert.deepEqual(readFilters(filterSearch(filters)), filters);
  const groups = buildGroups(lessons, chapters, filters.view, filters.scope);
  const solved = new Set(['s2-hessian', 's2-lagrange']);
  const visible = flat(filterGroups(groups, filters, solved, 's2-hessian'));
  assert.ok(visible.some(problem => problem.id === 's2-hessian'));
  assert.ok(!visible.some(problem => problem.id === 's2-lagrange'));
  assert.ok(visible.every(p => p.id.startsWith('s2-') && p.difficulty === 2));
  const query = { ...filters, query: 'HESSIAN 再求一次导', todo: false };
  assert.deepEqual(flat(filterGroups(groups, query, solved)).map(p => p.id), ['s2-hessian']);
  assert.equal(readFilters('?level=8').level, 0);
  assert.equal(readFilters('?view=bogus', 'chapter').view, 'chapter');
});
test('a fresh session focuses on the midterm; encoded filters survive refresh', () => {
  assert.deepEqual(readFilters(''), { view: 'path', scope: 'pre', query: '', level: 0, todo: false });
  for (const scope of ['pre', 'post', 'all']) {
    const filters = { scope, view: 'chapter', query: '梯度 + σ', level: 3, todo: true };
    assert.deepEqual(readFilters(filterSearch(filters)), filters);
  }
  assert.equal(readFilters('?scope=toString').scope, 'pre');
  assert.equal(readFilters('?scope=wrong', 'chapter', 'post').scope, 'post');
});

test('each scoped catalogue is a disjoint subset of all, without empty groups', () => {
  for (const view of ['path', 'chapter', 'stars']) {
    const get = scope => {
      const { groups, sequence } = reviewList(lessons, chapters, readFilters('?scope=' + scope + '&view=' + view), new Set());
      assert.ok(groups.length && groups.every(g => g.problems.length > 0));
      assert.ok(sequence.every(lesson => scope === 'all' || periodOf(lesson) === scope));
      return sequence.map(p => p.id);
    };
    const pre = get('pre'), post = get('post'), combined = get('all');
    assert.equal(new Set([...pre, ...post]).size, pre.length + post.length);
    assert.deepEqual(new Set([...pre, ...post]), new Set(combined));
    if (view !== 'path') assert.equal(combined.length, lessons.length);
  }
});

test('paging never crosses the chosen period, even with search, stars and a solved filter', () => {
  for (const view of ['chapter', 'path', 'stars']) {
    for (const scope of ['pre', 'post', 'all']) {
      for (const params of ['', '&todo=1', '&level=2', '&q=s&level=3&todo=1']) {
        const filters = readFilters('?scope=' + scope + '&view=' + view + params);
        const solved = new Set(['s1-elimination','s33-amsgrad']);
        const { sequence } = reviewList(lessons, chapters, filters, solved);
        assert.ok(sequence.length);
        for (const [i, item] of sequence.entries()) {
          const nav = lessonNavigation(lessons, chapters, filters, solved, item.id);
          assert.equal(nav.index, i);
          assert.equal(nav.total, sequence.length);
          assert.equal(nav.previous?.id, sequence[i-1]?.id);
          assert.equal(nav.next?.id, sequence[i+1]?.id);
          assert.deepEqual(readFilters(nav.search), filters);
          assert.equal(nav.home, nav.search + '#lesson-' + item.id);
        }
      }
    }
  }
});

test('a direct link that conflicts with a range or route gets a valid return target', () => {
  const solved = new Set(['s33-adam']);
  const filters = readFilters('?view=path&scope=pre&q=不存在&todo=1');
  const direct = lessonNavigation(lessons, chapters, filters, solved, 's33-adam');
  assert.equal(direct.filters.scope, 'post');
  assert.equal(direct.filters.view, 'chapter');
  assert.ok(direct.index >= 0);
  const todo = readFilters('?view=path&scope=post&todo=1');
  const marked = lessonNavigation(lessons, chapters, todo, solved, 's33-adam');
  assert.equal(marked.home, marked.search);
  assert.ok(marked.index >= 0);
});

test('shared basics and late optimizer references stay distinct', () => {
  assert.equal(basicsPeriod('midterm'), 'pre');
  assert.equal(basicsPeriod('gradient-descent'), 'post');
  assert.equal(basicsPeriod('linear-algebra'), undefined);
  assert.equal(referencePeriod('adam', 'S3.3 · PDF 第 13–18 页'), 'post');
  assert.equal(referencePeriod('lipschitz-gradient', 'S3.1–3.2 · PDF 第 10 页'), undefined);
});
test('the basic filter keeps both easy levels in the current scope and preserves them on next', () => {
  const filters = readFilters('?scope=pre&view=stars&level=basic');
  assert.deepEqual(readFilters(filterSearch(filters)), filters);
  const { sequence } = reviewList(lessons, chapters, filters, new Set());
  assert.deepEqual(new Set(sequence.map(p => p.difficulty)), new Set([1, 2]));
  assert.deepEqual(sequence.map(p => p.id).sort(), lessons.filter(p => periodOf(p) === 'pre' && p.difficulty <= 2).map(p => p.id).sort());
  assert.ok(lessonNavigation(lessons, chapters, filters, new Set(), sequence[0].id).search.includes('level=basic'));
});

test('all paper links point to actual study notes; index labels do not replace full titles', () => {
  const brief = readFileSync(new URL('../src/content/common/midterm.md', import.meta.url), 'utf8');
  for (const group of route) {
    if (group.topic) assert.ok(brief.includes('id="q' + group.topic + '"'), group.title);
  }
  for (const problem of lessons) {
    const text = readFileSync(new URL(problem.id + '.md', dir), 'utf8');
    assert.ok(text.includes('title: ') && text.includes('## 题目'), problem.id);
    if (text.includes('shortTitle:')) assert.match(text, /^shortTitle: \S.+$/m, problem.id);
  }
});
