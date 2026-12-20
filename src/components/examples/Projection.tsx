import { useState } from 'react';

const directions = [
  { label: '水平', degrees: 0, coords: '−1、1', explanation: '两点都在轴上，重构能回到原位。' },
  { label: '倾斜 45°', degrees: 45, coords: '−1/√2、1/√2', explanation: '每个点都丢掉一段垂直于轴的距离。' },
  { label: '竖直', degrees: 90, coords: '0、0', explanation: '两点投到同一处，无法区分左右。' },
];

export default function ProjectionExample() {
  const [selected, choose] = useState(0);
  const { degrees, coords, explanation } = directions[selected];
  const angle = degrees * Math.PI / 180;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const retained = Math.round(100 * c * c);
  const halfLength = Math.min(155 / Math.abs(c), 90 / Math.abs(s));
  // The two original points lie one unit either side of the mean (3, 1).
  const projection = (sign: number) => ({ x: 175 + sign * 97 * c * c, y: 99 - sign * 97 * c * s });
  return (
    <figure className="worked-example">
      <figcaption>换一条投影轴，看两个点还能不能分开</figcaption>
      <div className="example-switch" role="group" aria-label="投影方向">
        {directions.map(({ label }, index) => (
          <button key={label} type="button" aria-pressed={selected === index}
            onClick={() => choose(index)}>{label}</button>
        ))}
      </div>
      <svg className="projection-chart" viewBox="0 0 350 200" role="img"
        aria-label={directions[selected].label + '投影，两个坐标为' + coords}>
        <path d="M22 99H328 M175 9V189" stroke="#c8d6d9" strokeDasharray="3 4" />
        <line x1={175 - halfLength * c} y1={99 + halfLength * s} x2={175 + halfLength * c} y2={99 - halfLength * s}
          stroke="currentColor" strokeWidth="2" />
        {[-1, 1].map(sign => {
          const { x, y } = projection(sign);
          const origin = 175 + 97 * sign;
          return (
            <g key={sign}>
              <line x1={origin} y1={99} x2={x} y2={y} stroke="#a56108" strokeDasharray="4 3" strokeWidth="1.8" />
              <circle cx={origin} cy="99" r="7.5" fill="white" stroke="#a56108" strokeWidth="2.5" />
              <circle cx={x} cy={y} r="4.5" fill="currentColor" />
              <text x={origin} y="125" fontSize="14" textAnchor="middle" fill="#19252c">({3 + sign}, 1)</text>
            </g>
          );
        })}
      </svg>
      <p>橙圈是原来的两个点，绿点是投影后重构的位置。</p>
      <p aria-live="polite">一维坐标为 {coords}，保留方差 <strong>{retained}%</strong>。{explanation}</p>
    </figure>
  );
}
