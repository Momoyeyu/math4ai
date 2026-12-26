import { useDeferredValue, useEffect, useRef, useState } from 'react';
import { sitePath } from '../lib/site-paths';
import { toggleSolved, useSolved } from '../lib/study-store';
import { useReviewLocation } from '../lib/review-location';
import { scopedPath, updateReviewLocation } from '../lib/review-url';
import {
  difficultyLabels, filterSearch, matchesLevel, moduleThree, parseLevel, periodOf, reviewList, scopes, views,
  type Chapter, type Filters, type Lesson, type View,
} from '../lib/review';
import Difficulty from './Difficulty';
import Icon, { type IconName } from './Icons';

interface Props { lessons: Lesson[]; chapters: readonly Chapter[] }

const topicIcons: Record<string, IconName> = {
  eigen: 'eigen', svd: 'svd', projection: 'projection', differentiate: 'differentiate',
  fit: 'fit', smooth: 'smooth', descent: 'descent', newton: 'newton', adaptive: 'adaptive', matrix: 'matrix',
  '1': 'svd', '2': 'differentiate', '3.1–3.2': 'descent', '3.3': 'adaptive', '3.4': 'matrix',
};
const viewOrder: View[] = ['path', 'stars', 'chapter'];

function useRestorePosition({ scope, view, query, todo, level }: Filters) {
  useEffect(() => {
    if (!/^#(chapter|lesson)-/.test(location.hash)) return;
    let id: string;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const row = document.getElementById(id);
    if (!row) return;
    const lesson = id.startsWith('lesson-');
    row.scrollIntoView({ block: lesson ? 'center' : 'start' });
    if (!lesson) return;
    row.classList.add('returned');
    const clear = () => row.classList.remove('returned');
    window.addEventListener('hashchange', clear, { once: true });
    return () => {
      clear();
      window.removeEventListener('hashchange', clear);
    };
  }, [view, query, level, todo, scope]);
}

export default function ProblemIndex({ lessons, chapters }: Props) {
  const filters = useReviewLocation('path');
  const query = useDeferredValue(filters.query);
  const { view, level, todo, scope } = filters;
  const [error, setError] = useState('');
  const search = useRef<HTMLInputElement>(null);
  const solved = new Set(useSolved());
  const { groups, visible, sequence } = reviewList(lessons, chapters, { ...filters, query }, solved);
  const pool = groups.flatMap(group => group.problems);
  const completed = pool.filter(problem => solved.has(problem.id)).length;
  const bank = scope === 'all' ? lessons : lessons.filter(p => periodOf(p) === scope);
  const mastered = bank.filter(problem => solved.has(problem.id)).length;
  const next = sequence.find(problem => !solved.has(problem.id));
  const activeSearch = query.trim() !== '' || level !== 0 || todo;
  const suffix = filterSearch({ ...filters, query });
  const problemHref = (id: string) => sitePath('/problems/' + id + '/') + suffix;
  const reset = () => updateReviewLocation({ ...filters, query: '', level: 0, todo: false });
  const more = view === 'path' && activeSearch
    ? reviewList(lessons, chapters, { ...filters, query, view: 'chapter' }, solved).sequence.length - sequence.length
    : 0;
  const onRoute = view === 'path';
  useRestorePosition({ ...filters, query });

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey ||
         (event.target instanceof Element && event.target.closest('input,textarea,select,[contenteditable]'))) return;
      event.preventDefault();
      search.current?.focus();
    };
    document.addEventListener('keydown', keydown);
    return () => document.removeEventListener('keydown', keydown);
  }, []);

  function change(update: Partial<Filters>) {
    const target = { ...filters, ...update };
    if (update.level && onRoute && !pool.some(p => matchesLevel(p.difficulty, target.level))) target.view = 'stars';
    updateReviewLocation(target);
  }

  function mark(id: string) {
    try { toggleSolved(id); setError(''); }
    catch { setError('当前浏览器无法保存进度。'); }
  }

  return (
    <>
      <section className="study-cover" aria-label="复习进度">
        <div className="cover-art" aria-hidden="true">
          <img width="550" height="250" src={sitePath('/saddle.svg')} alt="" />
        </div>
        <div className="cover-info">
          <h1>人工智能数学方法</h1>
          <div className="meter">
            <progress value={mastered} max={bank.length || 1} aria-label="已掌握进度" />
            <span aria-live="polite">已掌握 <b>{mastered}</b> / {bank.length} 题</span>
          </div>
          <div className="launch">
            {next ? <>
              <a className="primary-button" href={problemHref(next.id)}>
                {completed > 0 ? '继续练习' : '开始练习'}<Icon name="arrow" size={17} />
              </a>
              <a className="next-title" href={problemHref(next.id)}>{next.title}</a>
            </> : activeSearch ? (
              <button type="button" className="primary-button" onClick={reset}>清空筛选</button>
            ) : bank.length > mastered ? (
              <button className="primary-button" type="button" onClick={() => change({ view: 'stars', todo: true })}>
                补练其他题<Icon name="arrow" size={17} />
              </button>
            ) : pool.length > 0 && (
              <a href={problemHref(pool[0].id)} className="primary-button">重新复习<Icon name="arrow" size={17} /></a>
            )}
          </div>
        </div>
      </section>
      <div className="library-toolbar">
        <div className="review-modes" role="group" aria-label="学习顺序">
          {viewOrder.map(mode => (
            <button key={mode} type="button" aria-pressed={view === mode} onClick={() => change({ view: mode })}>
              <Icon name={mode} size={17} />{views[mode]}
            </button>
          ))}
        </div>
        <div className="library-controls" role="search" aria-label="题库筛选">
          <label className="search-field">
            <Icon name="search" size={17} />
            <input ref={search} type="search" aria-label="搜索例题" placeholder={onRoute ? '搜索路线内题目' : '搜索题目或考点'}
              value={filters.query} onChange={event => change({ query: event.target.value })} />
            {!filters.query && <kbd aria-hidden="true">/</kbd>}
          </label>
          <div className="level-select">
            <Icon name="sliders" size={16} />
            <span aria-hidden="true">{level === 'basic' ? '1–2 星' : level ? level + ' 星' : '全部难度'}</span><Icon name="down" size={14} />
            <select aria-label="难度筛选" value={level} onChange={event => change({ level: parseLevel(event.target.value) })}>
              <option value={0}>全部难度</option>
              <option value="basic">1–2 星 · 基础题</option>
              {difficultyLabels.map((label, index) => (
                <option key={label} value={index + 1}>{index + 1} 星 · {label}</option>
              ))}
            </select>
          </div>
          <label className="checkbox"><input type="checkbox" aria-label="只看未掌握" checked={todo}
            onChange={event => change({ todo: event.target.checked })} />未掌握</label>
        </div>
      </div>
      {!activeSearch && scope !== 'all' && (
        <div className="scope-note">
          <span>暂按期中卷考点划分，模块三范围待确认。</span>
          <a href={sitePath() + filterSearch(moduleThree)}>补练模块三<Icon name="right" size={14} /></a>
        </div>
      )}
      {error && <p className="error" role="alert">{error}</p>}
      {activeSearch && <div className="filter-scope">
        <span role="status">{scopes[scope]} · 找到 {sequence.length} 题</span>
        {more > 0 && <button type="button" onClick={() => change({ view: 'chapter' })}>查看{scope === 'all' ? '' : scopes[scope]}全部 {sequence.length + more} 题</button>}
        <button type="button" onClick={reset}>重置筛选</button>
      </div>}
      {visible.length ? (
        <div className={'chapter-list view-' + view}>
          {visible.map(group => {
            const count = group.problems.filter(p => solved.has(p.id)).length;
            const step = groups.findIndex(item => item.id === group.id);
            const label = view === 'stars' ? group.id.slice(6) + ' 星' : view === 'chapter' ? 'S' + group.id : '';
            return (
              <section className="chapter" id={'chapter-' + group.id} key={group.id} data-tone={step % 6}>
                <header>
                  <span className="topic-icon"><Icon name={topicIcons[group.id] ?? 'stars'} size={19} /></span>
                  <h2>{label && <span className="chapter-code">{label}</span>}{group.title}</h2>
                  {group.topic && <a className="paper-link" href={scopedPath('/common/midterm/', scope) + '#q' + group.topic}
                    aria-label={'查看期中练习第 ' + group.topic + ' 题的解题要点'}><Icon name="book" size={13} />第 {group.topic} 题要点</a>}
                  <span className="chapter-count" aria-label={'已掌握 ' + count + ' 题，共 ' + group.problems.length + ' 题'}>{count} / {group.problems.length}</span>
                </header>
                <ul className="problem-list">
                  {group.problems.map(({ id, title, difficulty }) => {
                    const done = solved.has(id);
                    const action = done ? '取消已掌握' : '标记为已掌握';
                    return (
                      <li key={id} id={'lesson-' + id} data-complete={done}>
                        <button className="completion" aria-label={action + '，' + title} title={action}
                          type="button" aria-pressed={done} onClick={() => mark(id)}>
                          <span><Icon name="check" size={13} /></span>
                        </button>
                        <a href={problemHref(id)}>
                          <span className="lesson-name">{title}</span>
                          <Difficulty level={difficulty} />
                          <Icon name="right" size={15} />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="empty" role="status">
          <h2>{todo && completed === pool.length ? '这一组已全部掌握' : '当前条件下没有题目'}</h2>
          <p>{more > 0 ? '试试同一范围的全部课件题目。' : '可以调整难度、关键词或顶部的学习范围。'}</p>
        </div>
      )}
      {!activeSearch && <p className="bank-note">
        {onRoute ? <>
          <span>路线精选 {pool.length} 题</span>
          <button onClick={() => change({ view: 'chapter' })} type="button">查看{scopes[scope]}{scope === 'all' ? '' : '全部'} {bank.length} 题</button>
        </> : <span>{scopes[scope]}共 {bank.length} 题</span>}
      </p>}
    </>
  );
}
