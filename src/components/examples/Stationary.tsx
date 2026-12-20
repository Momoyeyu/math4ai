import { useState } from 'react';

const points = [[1, 0], [1, 2], [-3, 0], [-3, 2]];

// At a stationary point, the linear term vanishes. The two expressions
// below are the exact differences f(x+h,y)-f(x,y) and f(x,y+h)-f(x,y).
function Slice({ axis, curvature }: { axis: 'x' | 'y'; curvature: number }) {
  const samples = Array.from({ length: 61 }, (_, i) => {
    const h = (i - 30) / 30;
    const delta = curvature * h ** 2 / 2 + (axis === 'x' ? 1 : -1) * h ** 3;
    return [94 + 78 * h, 76 - 9 * delta].map(number => number.toFixed(2)).join(',');
  });
  const label = '只动 ' + axis + (curvature > 0 ? '，两边升高' : '，两边降低');
  return (
    <svg viewBox="0 0 188 180" role="img" aria-label={label}>
      <path d="M12 76H176 M94 10V142" stroke="#acbfc0" strokeDasharray="4 3" />
      <polyline points={samples.join(' ')} fill="none" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="94" cy="76" r="4.25" fill="#a56108" />
      <text x="94" y="166" fontSize="14" textAnchor="middle" fill="#19252c">{label}</text>
    </svg>
  );
}

export default function StationaryExample() {
  const [selected, choose] = useState(1);
  const [x, y] = points[selected];
  const xx = 6 * x + 6;
  const yy = 6 - 6 * y;
  const conclusion = xx * yy < 0 ? '鞍点' : xx > 0 ? '局部极小点' : '局部极大点';
  return (
    <figure className="worked-example">
      <figcaption>选一个驻点，沿两个方向分别走一小步</figcaption>
      <div className="example-switch" role="group" aria-label="选择驻点">
        {points.map(([a, b], index) => (
          <button type="button" key={index} aria-pressed={selected === index}
            onClick={() => choose(index)}>({a}, {b})</button>
        ))}
      </div>
      <div className="slice-pair">
        <Slice axis="x" curvature={xx} />
        <Slice axis="y" curvature={yy} />
      </div>
      <p>橙点是当前驻点。横向表示移动量，纵向表示函数值的变化。</p>
      <p aria-live="polite">这里 Hessian 的两个对角元是 {xx} 和 {yy}，所以是<strong>{conclusion}</strong>。</p>
    </figure>
  );
}
