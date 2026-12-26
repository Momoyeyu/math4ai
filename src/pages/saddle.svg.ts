// Orthographic drawing of z = x² − y². Each parabolic section is an exact
// quadratic Bézier; the control point follows from the section's midpoint.
type Point = [number, number];
function point(u: number, v: number): Point {
  return [265 + 161 * u - 89 * v, 115 + 26 * u + 38 * v - 67 * u ** 2 + 51 * v ** 2];
}
const coords = (p: Point) => p.map(x => +x.toFixed(2)).join(' ');
function section(f: (s: number) => Point, reverse = false) {
  const start = f(-1), middle = f(0), end = f(1);
  const control = middle.map((m, i) => 2*m - (start[i]+end[i])/2) as Point;
  return 'Q' + coords(control) + ' ' + coords(reverse ? start : end);
}

export function GET() {
  const bands = [];
  const mesh = [];
  const depth = 22, width = 32;
  for (let j = 0; j <= depth; j++) {
    const v = 2*j/depth - 1;
    const f = (u: number) => point(u, v);
    mesh.push('M' + coords(f(-1)) + section(f));
    if (j === 0) continue;
    const back = (u: number) => point(u, v - 2/depth);
    bands.push('M' + coords(f(-1)) + section(f) + 'L' + coords(back(1)) + section(back, true) + 'Z');
  }
  for (let j = 0; j <= width; j++) {
    const u = 2*j/width - 1;
    const f = (v: number) => point(u, v);
    mesh.push('M' + coords(f(-1)) + section(f));
  }
  const x = point(.5, 0);
  const y = point(-.45, .56);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 550 250" fill="none">
    <defs>
      <linearGradient id="paint" x1="15%" y1="10%" x2="78%" y2="99%">
        <stop stop-color="#B2D5FF"/><stop offset=".55" stop-color="#80A6FF"/><stop offset="1" stop-color="#395CDE"/>
      </linearGradient>
      <linearGradient id="ink" x1="0" y1="0" x2=".8" y2=".75">
        <stop stop-color="#788CEC"/><stop offset="1" stop-color="#2852CF"/>
      </linearGradient>
      <marker id="arr" markerWidth="7" markerHeight="7" refX="5" refY="3" orient="auto"><path d="M0 0 6 3 0 6" fill="#5273CA"/></marker>
    </defs>
    <g stroke="#5273CA" stroke-width="1.15" opacity=".8" marker-end="url(#arr)">
      <path d="M21 75.6 510 154.56"/><path d="M427 46 88 190.57"/><path d="M265 230V13"/>
    </g>
    <g font-family="Times New Roman,serif" font-size="19" font-style="italic" fill="#365BB5">
      <text x="518" y="159">x</text><text x="70" y="198">y</text><text x="274" y="20">z</text>
    </g>
    <path d="${bands.join('')}" fill="url(#paint)" fill-opacity=".42" fill-rule="nonzero"/>
    <path d="${mesh.join('')}" stroke="url(#ink)" opacity=".74" stroke-width=".92"/>
    <g stroke="#184CC8" stroke-width="1.85">
      <path d="M${coords(point(-1,0))}${section(u=>point(u,0))}"/>
      <path d="M${coords(point(0,-1))}${section(v=>point(0,v))}"/>
    </g>
    <path d="M${coords(x)}V${x[1]+61}M${coords(y)}V${y[1]+48}" stroke-dasharray="3 4" stroke="#3B5AC0" stroke-width="1.25"/>
    <circle cx="${x[0]}" cy="${x[1]}" r="5.5" stroke="white" stroke-width="2.2" fill="#FF9E38"/>
    <circle cx="${y[0]}" cy="${y[1]}" r="4.2" stroke="white" stroke-width="1.8" fill="#3151C8"/>
  </svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
}
