import { useState } from "react";

const baseline = 4;

export default function SpanStudy() {
  const [span, setSpan] = useState(5);
  const width = span * 54;
  const x = 250 - width / 2;
  const ratio = (span / baseline) ** 4;
  // Normalised elastic deflection curve for a uniformly loaded, simply supported beam.
  const curve = Array.from({ length: 61 }, (_, i) => {
    const t = i / 60;
    const deflection = (16 / 5) * (t - 2 * t ** 3 + t ** 4);
    return `${x + t * width},${72 + 4.5 * ratio * deflection}`;
  }).join(" ");

  return (
    <figure className="span-study bg-white p-5 sm:p-8">
      <figcaption className="flex flex-wrap items-center justify-between gap-2">
        <span className="annotation text-blue">Research note</span>
        <span className="text-sm font-medium">Span &amp; deflection</span>
      </figcaption>
      <svg
        className="mt-5 w-full"
        viewBox="0 0 500 186"
        role="img"
        aria-label="Simply supported beam with an exaggerated deflection curve under a uniform load"
      >
        <defs>
          <pattern id="graph" width="18" height="18" patternUnits="userSpaceOnUse">
            <path fill="none" stroke="#e4e9ef" strokeWidth="1" d="M0 18V0H18" />
          </pattern>
        </defs>
        <rect fill="url(#graph)" width="500" height="186" />
        <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
          <path d={`M${x} 72h${width}`} strokeWidth="4" />
          <path d={`M${x} 74l-11 16h22z M${x - 15} 94h30`} />
          <circle cx={x + width} cy="82" r="8" />
          <path d={`M${x + width - 15} 94h30`} />
          <g className="text-blue">
            <path d={`M${x} 24h${width}`} />
            {Array.from({ length: span * 2 + 1 }, (_, i) => (
              <path key={i} d={`M${x + i * 27} 24v37m-5-7 5 7 5-7`} />
            ))}
            <polyline strokeWidth="2.5" strokeDasharray="6 4" points={curve} />
          </g>
          <path
            strokeWidth="1"
            stroke="#8894a5"
            d={`M${x} 112v67m${width} 0v-67 M${x} 166h${width} M${x - 5} 171l10-10m${width - 10} 10 10-10`}
          />
        </g>
        <rect x="216" y="153" width="68" height="26" fill="white" />
        <text x="250" y="172" textAnchor="middle" className="fill-ink font-mono text-base">
          {span} m
        </text>
      </svg>
      <div className="mt-4 grid grid-cols-2 items-center gap-5 border-t border-line pt-4 sm:gap-8">
        <div>
          <label htmlFor="span" className="flex justify-between gap-1 text-sm font-medium">
            Span <span className="text-blue">{span} m</span>
          </label>
          <input
            type="range"
            id="span"
            className="block h-9 w-full cursor-pointer accent-blue"
            min={4}
            max={8}
            value={span}
            aria-valuetext={`${span} metres`}
            onChange={(event) => setSpan(event.target.valueAsNumber)}
          />
        </div>
        <output htmlFor="span" className="border-l border-line pl-5 sm:pl-8">
          <span className="block text-sm font-medium">Deflection</span>
          <strong className="text-[1.6rem] leading-9 font-semibold tracking-tight text-blue tabular-nums">
            {ratio.toFixed(2)}×
          </strong>
        </output>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-muted">
        Compared with a 4 m span, at constant stiffness and load per metre. Deflection varies with
        span to the fourth power.
      </p>
    </figure>
  );
}
