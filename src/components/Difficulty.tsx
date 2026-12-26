import { difficultyLabels } from '../lib/review';

const stars = [1, 2, 3, 4, 5];
export default function Difficulty({ level }: { level: number }) {
  const label = level + ' 星 · ' + difficultyLabels[level - 1];
  return (
    <span className="difficulty" role="img" title={label} aria-label={'难度 ' + label}>
      {stars.map(n => (
        <svg key={n} className={n > level ? 'unfilled' : undefined} width="14" height="14" viewBox="0 0 20 20"
          fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
          <path d="M10 1.7 12.5 7l5.8.75-4.24 4.11 1.06 5.83L10 14.9l-5.12 2.79 1.06-5.83L1.7 7.75 7.5 7Z" />
        </svg>
      ))}
    </span>
  );
}
