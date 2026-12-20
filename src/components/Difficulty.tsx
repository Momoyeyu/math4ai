import { difficultyLabels } from '../lib/review';

export default function Difficulty({ level }: { level: number }) {
  const label = level + ' 星 · ' + difficultyLabels[level - 1];
  return (
    <span className="difficulty" role="img" title={label} aria-label={'难度 ' + label}>
      <span aria-hidden="true">{'★'.repeat(level)}</span>
      <span aria-hidden="true" className="unfilled">{'☆'.repeat(5 - level)}</span>
    </span>
  );
}
