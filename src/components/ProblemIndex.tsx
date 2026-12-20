import { useDeferredValue, useEffect } from 'react';
import { sitePath } from '../lib/site-paths';
import { useSolved } from '../lib/study-store';
import { updateReviewLocation, useReviewLocation } from '../lib/review-location';
import {
  buildGroups, difficultyLabels, filterGroups, filterSearch, groupNumber, views,
  type Chapter, type Filters, type Lesson, type View,
} from '../lib/review';
import Difficulty from './Difficulty';

interface Props { lessons: Lesson[]; chapters: readonly Chapter[] }

export default function ProblemIndex({ lessons, chapters }: Props) {
  const filters = useReviewLocation('path');
  const query = useDeferredValue(filters.query);
  const { view, level, todo } = filters;
  const solved = new Set(useSolved());
  const groups = buildGroups(lessons, chapters, view);
  const pool = groups.flatMap(group => group.problems);
  const completed = pool.filter(problem => solved.has(problem.id)).length;
  const visible = filterGroups(groups, { ...filters, query }, solved);
  const remaining = visible.flatMap(group => group.problems);
  const next = remaining.find(problem => !solved.has(problem.id));
  const activeSearch = query.trim() !== '' || level !== 0 || todo;
  const problemHref = (id: string) => sitePath('/problems/' + id + '/') + filterSearch({ ...filters, query });
  // The static index only contains the foundation route. Chapter and star
  // links may point to a row that first appears during hydration.
  useEffect(() => {
    if (!/^#(chapter|lesson)-/.test(location.hash)) return;
    const target = [...document.querySelectorAll<HTMLElement>('.chapter[id], .problem-list li[id]')]
      .find(row => encodeURIComponent(row.id) === location.hash.slice(1));
    if (!target) return;
    const lesson = target.id.startsWith('lesson-');
    target.scrollIntoView({ block: lesson ? 'center' : 'start' });
    if (!lesson) return;
    target.classList.add('returned');
    const clear = () => target.classList.remove('returned');
    window.addEventListener('hashchange', clear, { once: true });
    return () => {
      clear();
      window.removeEventListener('hashchange', clear);
    };
  }, [view, query, level, todo]);

  function change(update: Partial<Filters>) {
    const target = { ...filters, ...update };
    if (target.view === 'path' && target.level > 3) {
      if (update.view === 'path') target.level = 0;
      else target.view = 'stars';
    }
    updateReviewLocation(target);
  }

  return (
    <>
      <header className="page-toolbar">
        <div className="problem-index-heading">
          <h1>课件例题</h1>
          <a className="dictionary-entry" href={sitePath('/cards/')}>词典</a>
        </div>
        <div className="library-controls" role="search" aria-label="题库筛选">
          <input className="search" type="search" aria-label="搜索例题" placeholder={view === 'path' ? '搜索基础路线' : '搜索题名、考点或页码'}
            value={filters.query} onChange={event => change({ query: event.target.value })} />
          <select aria-label="难度筛选" value={level}
            onChange={event => change({ level: Number(event.target.value) })}>
            <option value={0}>全部难度</option>
            {difficultyLabels.map((label, index) => (
              <option key={label} value={index + 1}>{index + 1} 星 · {label}</option>
            ))}
          </select>
          <label className="checkbox"><input type="checkbox" aria-label="只看未掌握" checked={todo}
            onChange={event => change({ todo: event.target.checked })} /> 未掌握</label>
        </div>
      </header>
      <div className="review-switch">
        <div className="review-modes" role="group" aria-label="学习顺序">
          {(Object.keys(views) as View[]).map(mode => (
            <button key={mode} type="button" aria-pressed={view === mode}
              onClick={() => change({ view: mode })}>
              {views[mode]}{mode === 'stars' && <span className="mode-count"> · {lessons.length}</span>}
            </button>
          ))}
        </div>
        <span className="progress-count" aria-live="polite">已掌握 {completed}/{pool.length}</span>
      </div>
      {view === 'path' && !activeSearch && (
        <div className="route-start">
          <div>
            <strong>{next ? (completed ? '接着练' : '从这里开始') : '基础路线已完成'}</strong>
            {next ? <span>先做 14 道一、二星题，再做 4 道三星题。</span> : <span>接下来可按星级补练其他题。</span>}
          </div>
          {next ? <a href={problemHref(next.id)}>{next.title} <span aria-hidden="true">→</span></a>
            : <button className="button" onClick={() => change({ view: 'stars', todo: true })}>继续练习</button>}
        </div>
      )}
      {view === 'path' && activeSearch && (
        <div className="filter-scope">
          <span>基础路线内找到 {remaining.length} 题</span>
          <button onClick={() => change({ view: 'stars' })}>在全部 {lessons.length} 题中找</button>
        </div>
      )}
      {visible.length ? (
        <div className="library">
          <nav className="chapter-nav" aria-label="题库目录">
            {visible.map(({ id, label }) => (
              <a key={id} href={'#chapter-' + id}><span>{groupNumber(view, id)}</span>{label}</a>
            ))}
          </nav>
          <div className="chapter-list">
            {visible.map(group => (
              <section className="chapter" id={'chapter-' + group.id} key={group.id}>
                <header>
                  <h2><span className="chapter-code">{groupNumber(view, group.id)}</span>{group.title}</h2>
                  <span className="chapter-count">{group.problems.length} 题</span>
                </header>
                <ul className="problem-list">
                  {group.problems.map(({ id, title, difficulty }) => (
                    <li key={id} id={'lesson-' + id}>
                      <a href={problemHref(id)}>
                        <span className="lesson-name">{title}</span>
                        {solved.has(id) && <span className="solved-mark" role="img" aria-label="已掌握">✓</span>}
                        <Difficulty level={difficulty} />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      ) : (
        <div className="empty" role="status">
          {todo && completed === pool.length ? '这一组已全部掌握。' : '没有匹配的例题。'}
          <button onClick={() => change({ query: '', level: 0, todo: false })}>清空筛选</button>
        </div>
      )}
    </>
  );
}
