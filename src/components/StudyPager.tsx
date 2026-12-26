import { sitePath } from '../lib/site-paths';
import { lessonNavigation, returnLabels, type Chapter, type Lesson, type Period } from '../lib/review';
import { useReviewLocation } from '../lib/review-location';
import { useSolved } from '../lib/study-store';
import Icon from './Icons';

export default function StudyPager({ id, lessons, chapters, period }: {
  id: string; lessons: Lesson[]; chapters: readonly Chapter[]; period: Period;
}) {
  const location = useReviewLocation('chapter', period);
  const solved = new Set(useSolved());
  const { filters, index, total, previous, next, search, home } = lessonNavigation(lessons, chapters, location, solved, id);
  const href = (item: Lesson) => sitePath('/problems/' + item.id + '/') + search;
  const back = sitePath() + home;
  return (
    <nav className="study-pager" aria-label="相邻例题">
      <div className="sequence-position">
        <a href={back}><Icon name="chapter" size={16} />{returnLabels[filters.view]}</a>
        <span>{index + 1} / {total}</span>
      </div>
      <div className="pagination">
        {previous ? <a href={href(previous)}><span>上一题</span>{previous.title}</a> : <div />}
        {next ? <a href={href(next)}><span>下一题</span>{next.title}</a>
          : <a href={back}>回到题目列表</a>}
      </div>
    </nav>
  );
}
