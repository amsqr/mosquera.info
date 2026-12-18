// Rosa de los vientos ornamentada (bloques Unicode de media altura) y lema.
//
// Script autónomo: se puede ejecutar con `node public/r.js` o cargar desde la
// página (Base.astro lo incluye con `defer`); en ambos casos imprime el bloque
// una sola vez al cargar. Sin dependencias.
function drawOrnateCompassRose() {
  const N = 61;
  const c = Math.floor(N / 2); // Center index (30)
  const grid = Array.from({ length: N }, () => Array(N).fill(0));

  // Helper to plot coordinates across all 8 octants symmetrically
  const setOct = (r, col, val = 1) => {
    const dr = c - r;
    const dc = c - col;
    for (const sr of [-1, 1]) {
      for (const sc of [-1, 1]) {
        const coords = [
          [c + sr * dr, c + sc * dc],
          [c + sr * dc, c + sc * dr],
        ];
        for (const [rr, cc] of coords) {
          if (rr >= 0 && rr < N && cc >= 0 && cc < N) {
            grid[rr][cc] = val;
          }
        }
      }
    }
  };

  // 1. Solid outer dark medallion base
  for (let r = 0; r < N; r++) {
    for (let col = 0; col < N; col++) {
      const dist = Math.hypot(r - c, col - c);
      if (dist <= 19.3) grid[r][col] = 1;
    }
  }

  // 2. Outer cardinal spires with hollow diamond tips
  const spires = [
    [0, 30],
    [1, 29], [2, 29],
    [3, 30], [4, 30], [5, 30], [6, 30], [7, 30],
    [8, 29], [8, 30],
    [9, 28], [9, 29], [9, 30],
    [10, 27], [10, 28], [10, 29], [10, 30],
  ];
  spires.forEach(([r, col]) => setOct(r, col, 1));

  // 3. Decorative filigree scrolls flanking each cardinal point
  const scrolls = [
    [2, 21], [2, 22], [2, 23], [2, 24],
    [3, 20], [3, 21], [3, 22], [3, 23], [3, 24], [3, 25],
    [4, 19], [4, 20], [4, 25], [4, 26],
    [5, 19], [5, 20], [5, 25], [5, 26],
    [6, 19], [6, 20], [6, 22], [6, 23], [6, 25], [6, 26],
    [7, 19], [7, 20], [7, 22], [7, 23], [7, 24], [7, 25],
    [8, 20], [8, 21], [8, 22],
    [9, 21], [9, 22], [9, 23],
    [10, 22], [10, 23], [10, 24], [10, 25],
  ];
  scrolls.forEach(([r, col]) => setOct(r, col, 1));

  // 4. Outer 45-degree intercardinal thorns
  const thorns = [
    [11, 11], [12, 12],
    [13, 13], [13, 14],
    [14, 13], [14, 14], [14, 15],
    [15, 14], [15, 15], [15, 16],
  ];
  thorns.forEach(([r, col]) => setOct(r, col, 1));

  // 5. Cut out the inner white ring & diagonal corner ticks
  for (let r = 0; r < N; r++) {
    for (let col = 0; col < N; col++) {
      const dist = Math.hypot(r - c, col - c);
      if (dist >= 15.6 && dist <= 16.7) grid[r][col] = 0;
    }
  }
  [[18, 18], [18, 19], [19, 18]].forEach(([r, col]) => setOct(r, col, 0));

  // 6. Carve out the white 8-point inner star rays
  for (let r = 9; r < 27; r++) setOct(r, 30, 0);
  for (let r = 17; r < 26; r++) setOct(r, 29, 0);
  for (let r = 21; r < 25; r++) setOct(r, 28, 0);

  for (let k = 19; k < 27; k++) setOct(k, k, 0);
  for (let k = 21; k < 27; k++) setOct(k, k + 1, 0);
  for (let k = 23; k < 27; k++) setOct(k, k + 2, 0);

  // 7. Carve central white halo and solid center hub
  for (let r = 0; r < N; r++) {
    for (let col = 0; col < N; col++) {
      const dist = Math.hypot(r - c, col - c);
      if (dist >= 3.2 && dist <= 4.6) grid[r][col] = 0;
      else if (dist < 3.2) grid[r][col] = 1;
    }
  }

  // 8. Pack 2 vertical pixels per character row using Unicode half-blocks
  const lines = [];
  for (let r = 0; r < N; r += 2) {
    let rowStr = '';
    for (let col = 0; col < N; col++) {
      const top = grid[r][col] === 1;
      const bot = r + 1 < N ? grid[r + 1][col] === 1 : false;
      rowStr += top && bot ? '█' : top ? '▀' : bot ? '▄' : ' ';
    }
    lines.push(rowStr);
  }

  return lines.join('\n');
}

var lema = '> Quo veritas ducit — wherever truth leads.';
var bloque = drawOrnateCompassRose() + '\n\n' + lema;

if (typeof console !== 'undefined') console.log('\n' + bloque);
