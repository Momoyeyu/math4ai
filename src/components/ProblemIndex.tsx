import { sitePath } from '../lib/site-paths';
import { useDeferredValue, useState } from 'react';
import { useSolved } from '../lib/study-store';

interface Problem { id: string; title: string; terms: string }
interface Group { id: string; title: string; label: string; problems: Problem[] }

export default function ProblemIndex({ groups }: { groups: Group[] }) {
  const [query, setQuery] = useState('');
  const [onlyUnsolved, setOnlyUnsolved] = useState(false);
  const terms = useDeferredValue(query).trim().toLowerCase().split(/\s+/).filter(Boolean);
  const solved = new Set(useSolved());
  const problemCount = groups.reduce((count, group) => count + group.problems.length, 0);
  const solvedCount = groups.reduce((count, group) =>
    count + group.problems.filter(({ id }) => solved.has(id)).length, 0);
  const visible = groups.map(group => ({
    ...group,
    problems: group.problems.filter(({ id, terms: searchable }) =>
      (!onlyUnsolved || !solved.has(id)) && terms.every(term => searchable.includes(term))),
  })).filter(group => group.problems.length > 0);

  return (
    <>
      <header className="page-toolbar">
        <div className="problem-index-heading">
          <h1>课件例题</h1>
          <a className="dictionary-entry" href={sitePath('/cards/')}>词典</a>
        </div>
        <div className="library-controls" role="search" aria-label="题库筛选">
          <input className="search" type="search" aria-label="搜索例题" placeholder="搜索例题" value={query}
            onChange={event => setQuery(event.target.value)} />
          <label className="checkbox"><input type="checkbox" aria-label="只看未掌握" checked={onlyUnsolved}
            onChange={event => setOnlyUnsolved(event.target.checked)} /> 未掌握</label>
          <span className="progress-count" aria-live="polite">已掌握 {solvedCount}/{problemCount}</span>
        </div>
      </header>
      {visible.length ? (
        <div className="library">
          <nav className="chapter-nav" aria-label="题库章节">
            {visible.map(({ id, label }) => (
              <a key={id} href={`#chapter-${id}`}><span>{id}</span>{label}</a>
            ))}
          </nav>
          <div className="chapter-list">
            {visible.map(group => (
              <section className="chapter" id={`chapter-${group.id}`} key={group.id}>
                <header>
                  <h2><span className="chapter-code">{group.id}</span>{group.title}</h2>
                  <span className="chapter-count">{group.problems.length} 题</span>
                </header>
                <ul className="problem-list">
                  {group.problems.map(({ id, title }) => (
                    <li key={id}><a href={sitePath(`/problems/${id}/`)}>
                      <span>{title}</span>
                      {solved.has(id) ? <span className="solved-mark" role="img" aria-label="已掌握" title="已掌握">✓</span> : null}
                    </a></li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      ) : <p className="empty" role="status">没有匹配的例题</p>}
    </>
  );
}
