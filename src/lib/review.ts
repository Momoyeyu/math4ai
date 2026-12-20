export const route = [
  {
    id: 'differentiate', label: '求导与极值', title: '从偏导到极值',
    ids: ['s2-linear', 's33-curvature', 's2-hessian', 's2-stationary', 's2-lagrange'],
  },
  {
    id: 'matrix', label: '矩阵与投影', title: '从矩阵乘法到降维',
    ids: ['s34-gram-exercise', 's1-quadratic-form', 's2-quadratic', 's1-pca-centering'],
  },
  {
    id: 'update', label: '迭代与判断', title: '算一次更新，判断下一步往哪走',
    ids: ['s33-sheet-31', 's31-quadratic', 's32-newton', 's33-adagrad', 's33-sheet-35'],
  },
  {
    id: 'combine', label: '综合手算', title: '综合手算',
    ids: ['s1-evd', 's1-svd-tall', 's2-ill-conditioned', 's33-adam'],
  },
];

export const difficultyLabels = ['直接代入', '基础手算', '多步计算', '综合推导', '长证明与复杂计算'];
export const views = { path: '基础路线', stars: '从易到难', chapter: '按课件' };
export type View = keyof typeof views;

export interface Lesson {
  id: string;
  title: string;
  difficulty: number;
  chapter: string;
  terms: string;
}

export interface Chapter { id: string; label: string; title: string }
export interface Group extends Chapter { problems: Lesson[] }

export interface Filters {
  view: View;
  level: number;
  query: string;
  todo: boolean;
}

export function readFilters(search: string, fallback: View = 'path'): Filters {
  const params = new URLSearchParams(search);
  const view = params.get('view');
  const level = Number(params.get('level'));
  return {
    view: view === 'chapter' || view === 'stars' || view === 'path' ? view : fallback,
    level: Number.isInteger(level) && level >= 1 && level <= 5 ? level : 0,
    query: params.get('q') ?? '',
    todo: params.get('todo') === '1',
  };
}

export function filterSearch(filters: Filters): string {
  const params = new URLSearchParams({ view: filters.view });
  if (filters.level) params.set('level', String(filters.level));
  if (filters.query) params.set('q', filters.query);
  if (filters.todo) params.set('todo', '1');
  return '?' + params.toString();
}

export function buildGroups(lessons: Lesson[], chapters: readonly Chapter[], view: View): Group[] {
  if (view === 'path') {
    const byId = new Map(lessons.map(problem => [problem.id, problem]));
    return route.map(({ id, label, title, ids }) => ({
      id, label, title,
      problems: ids.map(slug => {
        const problem = byId.get(slug);
        if (!problem) throw new Error('基础路线缺少题目 ' + slug);
        return problem;
      }),
    }));
  }
  if (view === 'stars') {
    return difficultyLabels.map((label, index) => ({
      id: 'level-' + (index + 1), label, title: label,
      problems: lessons.filter(problem => problem.difficulty === index + 1),
    }));
  }
  return chapters.map(({ id, label, title }) => ({
    id, label, title, problems: lessons.filter(problem => problem.chapter === id),
  }));
}

export function filterGroups(groups: Group[], filters: Filters, solved: Set<string>, current?: string) {
  const words = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return groups.map(group => ({
    ...group,
    problems: group.problems.filter(problem =>
      (!filters.level || problem.difficulty === filters.level) &&
      (!filters.todo || !solved.has(problem.id) || problem.id === current) &&
      words.every(term => problem.terms.includes(term))),
  })).filter(group => group.problems.length > 0);
}

export function groupNumber(view: View, id: string): string {
  if (view === 'path') return String(route.findIndex(section => section.id === id) + 1).padStart(2, '0');
  if (view === 'stars') return id.slice(6) + ' 星';
  return id;
}
