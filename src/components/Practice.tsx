import { useState } from 'react';
import type { practice } from '../lib/practice';

export default function Practice({ item }: { item: typeof practice[string] }) {
  const [selected, choose] = useState<number | null>(null);
  const correct = selected === item.correct;
  return (
    <section className="practice" id="practice" aria-labelledby="practice-title"
      data-result={selected === null ? undefined : correct ? 'correct' : 'incorrect'}>
      <h2 id="practice-title">随堂练习</h2>
      <p>{item.prompt}</p>
      <div className="practice-choices" role="group" aria-label="选择答案">
        {item.choices.map((choice, index) => (
          <button key={choice} className="button" type="button" aria-pressed={selected === index}
            onClick={() => choose(index)}>{choice}</button>
        ))}
      </div>
      <p className="practice-response" role="status">
        {selected !== null && <><strong>{correct ? '答对了。' : '这次选错了。'}</strong>{item.explanation}</>}
      </p>
    </section>
  );
}
