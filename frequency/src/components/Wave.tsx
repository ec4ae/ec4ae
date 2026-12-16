"use client";
import { useEffect, useRef } from "react";

/** Two signals that start out of phase and lock together, the "tuning in" moment of the reveal.
 *  `match` (0..100) decides how closely they end up aligned. */
export function Wave({ match, durationMs = 1400 }: { match: number; durationMs?: number }) {
  const a = useRef<SVGPathElement>(null);
  const b = useRef<SVGPathElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finalOffset = (1 - match / 100) * Math.PI; // 100% -> perfectly in phase
    const start = performance.now();
    let raf = 0;
    const path = (phase: number, amp: number, t: number) => {
      let d = "";
      for (let x = 0; x <= 300; x += 4) {
        const y = 60 + amp * Math.sin(x / 22 + phase + t * 4);
        d += `${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`;
      }
      return d;
    };
    const frame = (now: number) => {
      const p = reduced ? 1 : Math.min(1, (now - start) / durationMs);
      const ease = 1 - Math.pow(1 - p, 3);
      const offset = Math.PI * (1 - ease) + finalOffset * ease;
      const t = now / 1000;
      a.current?.setAttribute("d", path(0, 34, t));
      b.current?.setAttribute("d", path(offset, 34, t));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [match, durationMs]);

  return (
    <svg className="wave" viewBox="0 0 300 120" aria-hidden>
      <defs>
        <linearGradient id="wg" x1="0" x2="1">
          <stop offset="0" stopColor="#8338ec" />
          <stop offset="0.5" stopColor="#ff4d8d" />
          <stop offset="1" stopColor="#ff9f1c" />
        </linearGradient>
      </defs>
      <path ref={a} stroke="url(#wg)" />
      <path ref={b} stroke="#2ec4b6" />
    </svg>
  );
}
