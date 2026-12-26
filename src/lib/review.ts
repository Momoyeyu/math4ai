export const scopes = { pre: '期中前', post: '期中后', all: '全部' } as const;
export type Scope = keyof typeof scopes;
export type Period = Exclude<Scope, 'all'>;
export const views = { path: '复习路线', stars: '从易到难', chapter: '按课件' } as const;
export type View = keyof typeof views;
export const difficultyLabels = ['直接代入', '基础手算', '多步计算', '综合推导', '长证明与复杂计算'];

export interface Lesson {
  id: string;
  title: string;
  difficulty: number;
  chapter: string;
  terms: string;
}

export interface Chapter { id: string; title: string; preTitle?: string }
export const returnLabels = { path: '返回复习路线', stars: '返回难度列表', chapter: '返回课件目录' };
export function headingFor(chapter: Chapter, scope: Scope): string {
  return (scope === 'pre' && chapter.preTitle) || chapter.title;
}
export interface Group extends Chapter { problems: Lesson[]; topic?: number }
export interface Filters {
  scope: Scope;
  view: View;
  level: number | 'basic';
  query: string;
  todo: boolean;
}

interface Unit extends Chapter { ids: string[]; topic?: number }

// Topic numbers refer to the six tasks on the practice paper, not to exam predictions.
export const route: Unit[] = [
  { id: 'eigen', topic: 1, title: '相似变换与矩阵幂',
    ids: ['s1-elimination', 's1-gram-schmidt', 's1-evd', 's1-similarity'] },
  { id: 'svd', topic: 2, title: 'SVD 与最小范数解',
    ids: ['s1-svd-inverse', 's1-svd-tall', 's2-minimum-norm', 's1-svd-rank-deficient'] },
  { id: 'projection', topic: 3, title: 'PCA 与投影重构',
    ids: ['s1-image-compression', 's1-pca-centering', 's1-dictionary', 's2-pca'] },
  { id: 'differentiate', topic: 4, title: '梯度、Hessian 与凸性',
    ids: ['s2-linear', 's2-hessian', 's2-stationary', 's32-degenerate'] },
  { id: 'fit', topic: 5, title: '最小二乘与岭回归',
    ids: ['s2-quadratic', 's2-ill-conditioned', 's2-ridge'] },
  { id: 'smooth', topic: 6, title: '链式法则与 Lipschitz 常数',
    ids: ['s2-jacobian', 's2-chain', 's33-sheet-32'] },
  { id: 'descent', title: '步长与收敛',
    ids: ['s33-sheet-31', 's31-quadratic', 's31-positive-direction', 's32-condition'] },
  { id: 'newton', title: '曲率与 Newton 法',
    ids: ['s33-curvature', 's32-newton', 's31-precondition', 's32-double-well'] },
  { id: 'adaptive', title: '自适应梯度与动量',
    ids: ['s33-amsgrad', 's33-adagrad', 's33-sheet-35', 's33-adam'] },
  { id: 'matrix', title: 'Gram 矩阵与 Shampoo',
    ids: ['s34-gram-exercise', 's34-blocking-exercise', 's34-row-column', 's34-scale-exercise'] },
];

// A topic can reappear in a later slide deck. Keep a single, disjoint assignment
// for the bank, including these two exercises on the paper's Hessian topics.
const preChapters = new Set(['1', '2']);
const crossChapter = new Set(['s32-degenerate', 's33-sheet-32']);
export function periodOf({ id, chapter }: Pick<Lesson, 'id' | 'chapter'>): Period {
  return preChapters.has(chapter) || crossChapter.has(id) ? 'pre' : 'post';
}

export function moduleName(chapter: string) {
  if (chapter === '1') return '模块一';
  if (chapter === '2') return '模块二';
  if (chapter.startsWith('3.')) return '模块三';
  return '';
}

export const moduleThree: Filters = { scope: 'all', view: 'chapter', query: '模块三', level: 0, todo: false };

export function scopeOf(raw: string | null): Scope | undefined {
  return raw === 'pre' || raw === 'post' || raw === 'all' ? raw : undefined;
}

export function parseLevel(value: string | null): Filters['level'] {
  if (value === 'basic') return 'basic';
  const number = Number(value);
  return Number.isInteger(number) && number >= 1 && number <= 5 ? number : 0;
}

export function matchesLevel(difficulty: number, level: Filters['level']) {
  return level === 'basic' ? difficulty <= 2 : !level || difficulty === level;
}

export function readFilters(search: string, fallback: View = 'path', defaultScope: Scope = 'pre'): Filters {
  const params = new URLSearchParams(search);
  const view = params.get('view');
  return {
    scope: scopeOf(params.get('scope')) ?? defaultScope,
    view: view === 'chapter' || view === 'stars' || view === 'path' ? view : fallback,
    level: parseLevel(params.get('level')),
    query: params.get('q') ?? '',
    todo: params.get('todo') === '1',
  };
}

export function filterSearch(filters: Filters): string {
  const params = new URLSearchParams({ scope: filters.scope, view: filters.view });
  if (filters.level) params.set('level', String(filters.level));
  if (filters.query) params.set('q', filters.query);
  if (filters.todo) params.set('todo', '1');
  return '?' + params.toString();
}

export function buildGroups(lessons: Lesson[], chapters: readonly Chapter[], view: View, scope: Scope): Group[] {
  const includes = (lesson: Lesson) => scope === 'all' || periodOf(lesson) === scope;
  if (view === 'path') {
    const byId = new Map(lessons.map(problem => [problem.id, problem]));
    return route.map(({ id, title, ids, topic }) => ({
      id, title, topic,
      problems: ids.map(slug => {
        const problem = byId.get(slug);
        if (!problem) throw new Error('复习路线缺少题目 ' + slug);
        return problem;
      }).filter(includes),
    })).filter(group => group.problems.length > 0);
  }
  const bank = lessons.filter(includes);
  const groups = view === 'stars'
    ? difficultyLabels.map((title, index) => ({
        id: 'level-' + (index + 1), title,
        problems: bank.filter(problem => problem.difficulty === index + 1),
      }))
    : chapters.map(chapter => ({
        id: chapter.id, title: headingFor(chapter, scope),
        problems: bank.filter(problem => problem.chapter === chapter.id),
      }));
  return groups.filter(group => group.problems.length > 0);
}

export function filterGroups(groups: Group[], filters: Filters, solved: Set<string>, current?: string) {
  const words = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return groups.map(group => ({
    ...group,
    problems: group.problems.filter(problem =>
      matchesLevel(problem.difficulty, filters.level) &&
      (!filters.todo || !solved.has(problem.id) || problem.id === current) &&
      words.every(word => problem.terms.includes(word))),
  })).filter(group => group.problems.length > 0);
}

export function reviewList(lessons: Lesson[], chapters: readonly Chapter[], filters: Filters, solved: Set<string>, current?: string) {
  const groups = buildGroups(lessons, chapters, filters.view, filters.scope);
  const visible = filterGroups(groups, filters, solved, current);
  const sequence = visible.flatMap(group => group.problems);
  return { groups, visible, sequence };
}

export function lessonNavigation(lessons: Lesson[], chapters: readonly Chapter[], filters: Filters, solved: Set<string>, id: string) {
  let { sequence } = reviewList(lessons, chapters, filters, solved, id);
  let index = sequence.findIndex(problem => problem.id === id);
  // Direct links can carry stale filters, e.g. when a lesson moves between routes.
  if (index < 0) {
    const lesson = lessons.find(problem => problem.id === id);
    if (!lesson) throw new Error('找不到题目 ' + id);
    filters = readFilters('', 'chapter', filters.scope === 'all' ? 'all' : periodOf(lesson));
    sequence = reviewList(lessons, chapters, filters, solved).sequence;
    index = sequence.indexOf(lesson);
  }
  const search = filterSearch(filters);
  const home = search + (filters.todo && solved.has(id) ? '' : '#lesson-' + id);
  return { filters, search, home, index, total: sequence.length, previous: sequence[index-1], next: sequence[index+1] };
}
