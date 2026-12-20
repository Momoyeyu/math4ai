import { useState } from 'react';

const rates = [0.95, 0.5, 0.25];
const stepText = [
  '每走一步都换到最低点的另一侧，距离只缩短 10%。',
  '一步就到最低点，后面每步都停在 −1。',
  '始终留在最低点右侧，距离每步减半。',
];

export default function DescentExample() {
  const [selection, choose] = useState(0);
  const rate = rates[selection];
  const multiplier = 1 - 2 * rate;
  // The worked problem has x* = -1. Show the first four steps from x0 = 1.
  const points = Array.from({ length: 5 }, (_, t) => -1 + 2 * multiplier ** t);
  const px = (t: number) => 40 + t * 75;
  const py = (x: number) => 93 - (x + 1) * 35;
  return (
    <figure className="worked-example">
      <figcaption>从 x₀ = 1 出发，换一个学习率</figcaption>
      <div className="example-switch" role="group" aria-label="学习率">
        {rates.map((value, index) => (
          <button type="button" key={value} aria-pressed={selection === index}
            onClick={() => choose(index)}>η = {value}</button>
        ))}
      </div>
      <svg className="descent-chart" viewBox="0 0 374 201" role="img"
        aria-label={'位置依次为 ' + points.map(x => Number(x.toFixed(4))).join('、')}>
        <g stroke="#c9d8d8" strokeWidth="1">
          <path d="M40 10V175H354" fill="none" />
          <path d="M40 23H354 M40 163H354" strokeDasharray="3 3" />
          <path d="M40 93H354" stroke="#a56108" strokeWidth="1.5" strokeDasharray="5 3" />
        </g>
        <g fill="currentColor" fontSize="12" textAnchor="end">
          <text x="30" y="27">1</text><text x="30" y="97" fill="#87510e">−1</text><text x="30" y="167">−3</text>
        </g>
        <polyline points={points.map((x, t) => px(t) + ',' + py(x)).join(' ')}
          fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        {points.map((x, t) => (
          <g key={t}>
            <circle cx={px(t)} cy={py(x)} r="4" fill="currentColor" />
            <text x={px(t)} y="192" fontSize="12" textAnchor="middle" fill="#485e69">
              {t === 0 ? '起点' : '第 ' + t + ' 步'}
            </text>
          </g>
        ))}
      </svg>
      <div aria-live="polite">
        <p>虚线是目标位置 −1。每步误差乘 <strong>{Number(multiplier.toFixed(2))}</strong>。</p>
        <p>前两步到 {Number(points[1].toFixed(2))}、{Number(points[2].toFixed(2))}。{stepText[selection]}</p>
      </div>
    </figure>
  );
}
