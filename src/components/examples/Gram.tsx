import { useState } from 'react';

const matrix = [[1, -1], [2, 0]];
const columns = matrix[0].map((_, j) => matrix.map(row => row[j]));
const formatFactor = (value: number) => value < 0 ? '(' + value + ')' : String(value);

export default function GramExample() {
  const [byRow, setByRow] = useState(true);
  const [cell, setCell] = useState([0, 1]);
  const vectors = byRow ? matrix : columns;
  const [i, j] = cell;
  const first = vectors[i];
  const second = vectors[j];
  const axis = byRow ? '行' : '列';
  const dot = (left: number[], right: number[]) => left[0] * right[0] + left[1] * right[1];
  const terms = first.map((value, k) => formatFactor(value) + ' × ' + formatFactor(second[k]));
  return (
    <figure className="worked-example">
      <figcaption>点结果矩阵的格子，查看计算过程</figcaption>
      <div className="example-switch" role="group" aria-label="矩阵乘法顺序">
        <button type="button" aria-pressed={byRow} onClick={() => setByRow(true)}>GGᵀ · 行内积</button>
        <button type="button" aria-pressed={!byRow} onClick={() => setByRow(false)}>GᵀG · 列内积</button>
      </div>
      <div className="gram-layout">
        <div className="gram-matrix" aria-label="结果矩阵">
          {vectors.map((left, row) => vectors.map((right, col) => (
            <button key={row + '-' + col} type="button" aria-pressed={row === i && col === j}
              aria-label={'第 ' + (row + 1) + ' 行第 ' + (col + 1) + ' 列，值为 ' + dot(left, right)}
              onClick={() => setCell([row, col])}>{dot(left, right)}</button>
          )))}
        </div>
        <div className="gram-value" aria-live="polite">
          <p>原矩阵第 {i + 1} {axis}与第 {j + 1} {axis}</p>
          <p>({first.join(', ')}) · ({second.join(', ')})</p>
          <p>{terms.join(' + ')} = <strong>{dot(first, second)}</strong></p>
        </div>
      </div>
    </figure>
  );
}
