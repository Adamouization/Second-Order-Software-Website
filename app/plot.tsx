"use client";

import { useRef } from "react";

// Each section follows four cubic Béziers. Vary the crest heights with depth
// and retain subpixel precision so neighbouring strokes stay evenly spaced.
function contour(i: number) {
  const t = i / 92;
  const bend = Math.sin(Math.PI * t);
  const x = (24 + t * 148).toFixed(2);
  const y = 235 + t * 100;
  const crest = (43 + t * 174 - bend * 93).toFixed(2);
  const valley = (210 + t * 137 + bend * 13).toFixed(2);
  const hill = (195 - bend * 112 + t * 80).toFixed(2);
  const d = `M0 ${y.toFixed(2)} C72 ${(y - 15).toFixed(2)} 60 ${hill} 124 ${hill} S211 ${valley} 265 ${valley} C342 ${valley} 334 ${crest} 414 ${crest} S500 ${(y - 30).toFixed(2)} 574 ${(y - 48).toFixed(2)}`;
  return { x, d };
}

const lines = Array.from({ length: 93 }, (_, i) => contour(i));

export default function Plot() {
  const surface = useRef<SVGGElement>(null);
  return (
    <div className="plot" aria-hidden="true">
      <svg
        viewBox="0 0 770 430"
        onPointerMove={(event) => {
          if (
            event.pointerType !== "mouse" ||
            matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const rect = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          surface.current!.style.transform = `skewY(${x * 4}deg) scaleY(${1 - y * 0.09})`;
        }}
        onPointerLeave={() =>
          surface.current!.style.removeProperty("transform")
        }
      >
        <defs>
          <linearGradient id="ink" x2="0" y2="1">
            <stop stopColor="#3824fa" />
            <stop offset="1" stopColor="#6650ff" />
          </linearGradient>
        </defs>
        <g ref={surface}>
          <g stroke="url(#ink)" strokeWidth="1.15" fill="none">
            {lines.map(({ x, d }) => (
              <path key={x} transform={`translate(${x})`} d={d} />
            ))}
          </g>
          {[
            [148, 195],
            [482, 20],
            [437, 347],
          ].map(([x, y]) => (
            <g key={x} fill="var(--blue)">
              <path
                stroke="currentColor"
                strokeDasharray="3 5"
                d={`M${x} ${y}V396`}
              />
              <circle cx={x} cy={y} r="5" stroke="white" strokeWidth="2" />
              <circle cx={x} cy="396" r="2.5" />
            </g>
          ))}
        </g>
      </svg>
      <div className="legend">Fig. 01 &nbsp; / &nbsp; Second derivative</div>
    </div>
  );
}
