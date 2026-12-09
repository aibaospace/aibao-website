"use client";

import { useState } from "react";
import { Grid2X2 } from "lucide-react";

const samples = 32;
const precisions = [2, 4, 8] as const;
type Precision = (typeof precisions)[number];

// A synthetic weight field keeps the precision comparison reproducible.
const weights = Array.from({ length: samples }, (_, row) =>
  Array.from({ length: samples }, (_, col) => {
    const x = col / (samples - 1);
    const y = row / (samples - 1);
    const ridge = 0.36 + 0.17 * Math.cos(4.8 * y + 0.65);
    const crest = Math.exp(-((x - ridge) ** 2 / 0.019 + (y - 0.52) ** 2 / 0.21));
    const shoulder = Math.exp(-((x - 0.73) ** 2 / 0.016 + (y - 0.50) ** 2 / 0.075));
    return 0.045 + 0.87 * crest + 0.54 * shoulder;
  })
);

function project(col: number, row: number, height: number) {
  const x = col / (samples - 1);
  const y = row / (samples - 1);
  return `${(143 + x * 335 - y * 103).toFixed(1)},${(124 + x * 56 + y * 84 - height * 139).toFixed(1)}`;
}

function surfacePaths(bits: Precision) {
  const maxCode = 2 ** bits - 1;
  const rows = weights.map((row, i) => row.map((weight, j) =>
    project(j, i, Math.round(weight * maxCode) / maxCode)
  ));
  return rows.slice(1).map((front, index) => {
    const back = rows[index];
    const crossLines = front.filter((_, col) => col % 2 === 0)
      .map((point, i) => `M${back[i * 2]}L${point}`).join("");
    return {
      band: `M${back.join("L")}L${[...front].reverse().join("L")}Z`,
      wire: `M${front.join("L")}`,
      crossLines,
    };
  });
}

export function WeightPlot() {
  const [bits, setBits] = useState<Precision>(8);
  const bands = surfacePaths(bits);

  return (
    <figure className="weight-plot" aria-labelledby="weight-plot-title">
      <figcaption className="plot-heading">
        <span id="weight-plot-title"><Grid2X2 size={15} /> Weight quantization</span>
        <span>{samples} × {samples} synthetic</span>
      </figcaption>
      <svg className="weight-surface" viewBox="0 0 520 288" role="img" aria-label={`Illustrative weight matrix quantized to ${2 ** bits} levels. Lower precision produces coarser steps.`}>
        <defs>
          <linearGradient id="weight-fill" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="263">
            <stop stopColor="#f8ecd1" />
            <stop offset=".28" stopColor="#dcc397" />
            <stop offset=".64" stopColor="#aa9063" />
            <stop offset="1" stopColor="#625843" />
          </linearGradient>
        </defs>
        {bands.map((band, row) => (
          <g key={row}>
            <path d={band.band} fill="url(#weight-fill)" />
            <path d={band.crossLines} fill="none" stroke="#564931" strokeWidth=".7" strokeOpacity=".74" />
            <path d={band.wire} fill="none" stroke="#f1e2bf" strokeWidth=".85" strokeOpacity=".83" />
          </g>
        ))}
      </svg>
      <div className="plot-controls">
        <div className="precision-options" role="group" aria-label="Weight precision">
          {precisions.map(value => (
            <button key={value} type="button" aria-pressed={bits === value} onClick={() => setBits(value)}>{value}-bit</button>
          ))}
        </div>
        <output aria-live="polite">{2 ** bits} levels</output>
      </div>
    </figure>
  );
}
