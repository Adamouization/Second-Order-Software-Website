"use client";

import { useEffect, useRef, useState } from "react";

const stages = [
  ["The problem", "Jobs take too long."],
  ["First order", "Run more jobs in parallel."],
  ["Second order", "Too many jobs overload the database."],
];

export default function MotionDiagram() {
  const figure = useRef<HTMLElement>(null);
  const [playback, setPlayback] = useState<
    "static" | "waiting" | "playing" | "paused" | "finished"
  >("static");
  const [run, setRun] = useState(0);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !preference.matches) {
          setPlayback("playing");
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    const watch = () => {
      observer.disconnect();
      setPlayback(preference.matches ? "static" : "waiting");
      if (!preference.matches) observer.observe(figure.current!);
    };
    watch();
    preference.addEventListener("change", watch);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", watch);
    };
  }, []);

  function toggle() {
    if (playback === "finished") setRun((value) => value + 1);
    setPlayback(playback === "playing" ? "paused" : "playing");
  }

  return (
    <figure className="motion-diagram" ref={figure} data-playback={playback}>
      <div className="flex items-center justify-between gap-3">
        <span className="label">Time per job</span>
        <button
          type="button"
          onClick={toggle}
          disabled={playback === "static" || playback === "waiting"}
        >
          <span aria-hidden="true">
            {playback === "finished" ? "↻" : playback === "playing" ? "Ⅱ" : "▶"}
          </span>
          {playback === "finished"
            ? "Replay"
            : playback === "playing"
              ? "Pause"
              : "Resume"}
        </button>
      </div>
      <div key={run}>
        <svg
          viewBox="0 0 560 240"
          role="img"
          aria-label="Illustration: initially, more parallel jobs reduce the time per job. The tangent projects that improvement. The curve turns upwards as database contention slows each job."
        >
          <defs>
            <pattern
              id="plot-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path d="M0 40V0H40" fill="none" stroke="#555477" />
            </pattern>
            <linearGradient id="difference" x1="0" x2="1" y1="0" y2="0">
              <stop stopColor="#9280ff" stopOpacity="0" />
              <stop offset="1" stopColor="#9280ff" stopOpacity=".45" />
            </linearGradient>
          </defs>
          <path fill="url(#plot-grid)" d="M0 0H560V240H0Z" />
          <g strokeLinecap="round" fill="none">
            <path
              className="draw baseline"
              pathLength="1"
              d="M20 100H540"
              stroke="#c6c4df"
              strokeWidth="2"
            />
            <g className="tangent">
              <path
                strokeDasharray="7 8"
                stroke="#eeeaff"
                strokeWidth="3"
                d="M40 70L520 190"
              />
              <circle cx="160" cy="100" r="7" fill="#fff" />
            </g>
            {/* The control point and endpoint of the tangent both lie on
              y = 100 + (x - 160)/4, matching the curve's initial slope. */}
            <path
              className="gap-fill"
              fill="url(#difference)"
              d="M160 100Q340 145 520 24V190Z"
            />
            <path
              className="draw curve"
              pathLength="1"
              stroke="#b6aaff"
              strokeWidth="5"
              d="M160 100Q340 145 520 24"
            />
            <g className="outcome">
              <circle cx="520" cy="24" r="16" fill="#b6aaff" opacity=".25" />
              <circle cx="520" cy="24" r="7" fill="white" />
            </g>
          </g>
        </svg>
        <div className="label justify-end">More parallel jobs →</div>
        <ol>
          {stages.map(([title, text], index) => (
            <li
              key={title}
              onAnimationEnd={
                index === 2 ? () => setPlayback("finished") : undefined
              }
            >
              <span className="label">
                0{index + 1} / {title}
              </span>
              {text}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
