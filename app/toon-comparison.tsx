"use client";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";

export default function ToonComparison() {
  const divider = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);

  function resumeAutoplay() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPaused(false);
    setPosition(null);
  }

  function moveDivider(event: PointerEvent<HTMLDivElement>) {
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const percent = Math.round(((event.clientX - left) / width) * 100);
    setPosition(Math.max(0, Math.min(100, percent)));
  }

  return (
    <div
      className="preview toon"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        moveDivider(event);
      }}
      onLostPointerCapture={resumeAutoplay}
      onPointerMove={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          moveDivider(event);
        }
      }}
    >
      <Image
        src="/cartoon.webp"
        width={1536}
        height={1024}
        sizes="(min-width:768px) 44vw, 88vw"
        alt=""
      />
      <div
        ref={divider}
        className={position === null ? "divider autoplay" : "divider"}
        style={position === null
          ? { animationPlayState: paused ? "paused" : "running" }
          : { width: `${position}%` }}
      >
        <div className="original">
          <Image
            src="/photo.webp"
            width={1500}
            height={1000}
            sizes="(min-width:768px) 44vw, 88vw"
            alt=""
          />
        </div>
      </div>
      <input
        type="range"
        aria-label="Show more of the original photo or cartoon"
        aria-valuetext={position === null ? undefined : `${position}% original photo`}
        value={position ?? 50}
        onFocus={(event) => {
          if (position === null && divider.current) {
            const width = event.currentTarget.clientWidth;
            setPosition(Math.round(100 * divider.current.clientWidth / width));
          }
        }}
        onBlur={resumeAutoplay}
        onChange={(event) => setPosition(event.currentTarget.valueAsNumber)}
      />
    </div>
  );
}
