// Converts a binary, Z-up STL terrain to a compact height grid.
//
//   node tools/stl-to-grid.mjs example/kandersteg.stl example/kandersteg-grid 5
//
// Writes <output>.json (header) and <output>.bin (16-bit heights, little
// endian, rows from south to north). The last argument is the cell size in
// the units of the STL.

import { readFileSync, writeFileSync } from "node:fs";
import { basename } from "node:path";

const [input, output, cellArgument = "5"] = process.argv.slice(2);
const cell = Number(cellArgument);

const file = readFileSync(input);
const triangles = file.readUInt32LE(80);

const min = [Infinity, Infinity, Infinity];
const max = [-Infinity, -Infinity, -Infinity];
const positions = new Float32Array(triangles * 9);

for (let t = 0; t < triangles; t++) {
  for (let i = 0; i < 9; i++) {
    const value = file.readFloatLE(84 + t * 50 + 12 + i * 4);

    positions[t * 9 + i] = value;
    min[i % 3] = Math.min(min[i % 3], value);
    max[i % 3] = Math.max(max[i % 3], value);
  }
}

const columns = Math.floor((max[0] - min[0]) / cell) + 1;
const rows = Math.floor((max[1] - min[1]) / cell) + 1;
const heights = new Float64Array(columns * rows).fill(NaN);
const tolerance = 0.0005;

for (let t = 0; t < positions.length; t += 9) {
  const ax = (positions[t] - min[0]) / cell;
  const ay = (positions[t + 1] - min[1]) / cell;
  const bx = (positions[t + 3] - min[0]) / cell;
  const by = (positions[t + 4] - min[1]) / cell;
  const cx = (positions[t + 6] - min[0]) / cell;
  const cy = (positions[t + 7] - min[1]) / cell;
  const determinant = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);

  if (Math.abs(determinant) < 1e-9) {
    continue;
  }

  const x0 = Math.max(0, Math.ceil(Math.min(ax, bx, cx) - tolerance));
  const x1 = Math.min(columns - 1, Math.floor(Math.max(ax, bx, cx) + tolerance));
  const y0 = Math.max(0, Math.ceil(Math.min(ay, by, cy) - tolerance));
  const y1 = Math.min(rows - 1, Math.floor(Math.max(ay, by, cy) + tolerance));

  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      const wa = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / determinant;
      const wb = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / determinant;
      const wc = 1 - wa - wb;

      if (Math.min(wa, wb, wc) < -tolerance) {
        continue;
      }

      const height =
        wa * positions[t + 2] + wb * positions[t + 5] + wc * positions[t + 8];
      const node = y * columns + x;

      if (!(heights[node] >= height)) {
        heights[node] = height;
      }
    }
  }
}

const missing = heights.filter(Number.isNaN).length;

if (missing > 0) {
  // Take the nearest filled neighbour along the row, then along the column.
  for (const [count, length, step, stride] of [
    [rows, columns, 1, columns],
    [columns, rows, columns, 1]
  ]) {
    for (let line = 0; line < count; line++) {
      for (const direction of [1, -1]) {
        let previous = NaN;

        for (let k = 0; k < length; k++) {
          const position = direction === 1 ? k : length - 1 - k;
          const node = line * stride + position * step;

          if (Number.isNaN(heights[node])) {
            heights[node] = previous;
          } else {
            previous = heights[node];
          }
        }
      }
    }
  }
}

const zStep = (max[2] - min[2]) / 65535;
const values = Uint16Array.from(heights, (height) =>
  Math.min(65535, Math.max(0, Math.round((height - min[2]) / zStep)))
);

writeFileSync(`${output}.bin`, Buffer.from(values.buffer));
writeFileSync(
  `${output}.json`,
  `${JSON.stringify(
    {
      source: basename(input),
      file: `${basename(output)}.bin`,
      columns,
      rows,
      cell,
      x0: min[0],
      y0: min[1],
      z0: min[2],
      zStep
    },
    null,
    2
  )}\n`
);

console.log(`${columns} × ${rows} cells, ${missing} without data`);
