import { sitePath } from '../lib/site-paths';
import { buildGroups, filterGroups, filterSearch, views, type Chapter, type Lesson } from '../lib/review';
import { useReviewLocation } from '../lib/review-location';
import { useSolved } from '../lib/study-store';

export default function StudyPager({ id, lessons, chapters }: {
  id: string; lessons: Lesson[]; chapters: readonly Chapter[];
}) {
  const filters = useReviewLocation('chapter');
  const solved = new Set(useSolved());
  const groups = buildGroups(lessons, chapters, filters.view);
  const sequence = filterGroups(groups, filters, solved, id).flatMap(group => group.problems);
  const index = sequence.findIndex(lesson => lesson.id === id);
  const previous = sequence[index - 1];
  const next = index === -1 ? undefined : sequence[index + 1];
  const search = filterSearch(filters);
  const href = (item: Lesson) => sitePath('/problems/' + item.id + '/') + search;
  const back = sitePath() + search + (filters.todo && solved.has(id) ? '' : '#lesson-' + id);

  return (
    <nav className="study-pager" aria-label="相邻例题">
      <div className="sequence-position">
        <a href={back}>返回{views[filters.view]}</a>
        {index >= 0 && <span>{index + 1} / {sequence.length}</span>}
      </div>
      <div className="pagination">
        {previous ? <a href={href(previous)}><span>上一题</span>{previous.title}</a> : <div />}
        {next ? <a href={href(next)}><span>下一题</span>{next.title}</a>
          : <a href={back}>回到题目列表</a>}
      </div>
    </nav>
  );
}
