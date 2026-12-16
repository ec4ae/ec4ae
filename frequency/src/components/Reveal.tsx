"use client";
import { useEffect, useState } from "react";
import { displayScore, TIER_LABELS, type RevealResult } from "@/lib/engine/score";
import { Wave } from "./Wave";

function useCountUp(target: number, enabled: boolean, ms = 1200) {
  const [v, setV] = useState(enabled ? 0 : target);
  useEffect(() => {
    if (!enabled) return setV(target);
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, enabled, ms]);
  return v;
}

export function Reveal({ result, otherName, showExact, children }: {
  result: RevealResult; otherName: string; showExact: boolean; children?: React.ReactNode;
}) {
  const overall = displayScore(result.overall, showExact);
  const count = useCountUp(result.overall, overall.exact);
  // Low scores open with strengths: alignments come before the number's context.
  const low = result.overallTier === "different";

  return (
    <div className="reveal">
      <Wave match={result.overall} />
      <div className="score-hero">
        <div className="muted small">You &amp; {otherName}</div>
        {overall.exact ? <div className="score-num">{count}%</div> : <div className="score-tier">{overall.text}</div>}
        {overall.exact && <div className="muted">{TIER_LABELS[result.overallTier]}</div>}
        {low && <div className="muted small" style={{ marginTop: 6 }}>Different wavelengths make for the best conversations.</div>}
      </div>

      <div className="stagger reveal">
        {result.alignments.length > 0 && (
          <div className="card">
            <h2 style={{ fontSize: 15, marginBottom: 6 }} className="muted">{low ? "Where you meet" : "Strongest alignment"}</h2>
            {result.alignments.map((a) => (
              <div className="align" key={a.dimension}><span className="align-dot" /><span>{a.text}</span></div>
            ))}
          </div>
        )}

        {result.modes.length > 0 && (
          <div className="card">
            {result.modes.map((m) => {
              const d = displayScore(m.score, showExact);
              return (
                <div className="mode-row" key={m.mode}>
                  <span>{m.label}</span>
                  <span style={{ fontWeight: 650 }}>{d.text}</span>
                </div>
              );
            })}
          </div>
        )}

        {result.sharedInterests.length > 0 && (
          <div className="pills">{result.sharedInterests.map((i) => <span className="pill" key={i}>{i}</span>)}</div>
        )}

        {result.cosmic && (
          <div className="card">
            <div className="muted small" style={{ marginBottom: 6 }}>Written in the stars</div>
            <div style={{ fontWeight: 650 }}>{result.cosmic.signs.join("  ✕  ")}</div>
            <div className="muted" style={{ marginTop: 4 }}>{result.cosmic.text}</div>
          </div>
        )}

        {result.starter && (
          <div className="card">
            <div className="muted small" style={{ marginBottom: 6 }}>Ask each other</div>
            <div className="starter">“{result.starter}”</div>
          </div>
        )}

        {result.lowConfidence && (
          <div className="muted small">Based on a partial profile. Finishing your assessment sharpens results.</div>
        )}

        {children}
      </div>
    </div>
  );
}

export function FullReport({ result, showExact }: { result: RevealResult; showExact: boolean }) {
  return (
    <div className="reveal">
      <div className="card">
        <h2 style={{ marginBottom: 10 }}>By area</h2>
        {result.areas.map((a) => (
          <div key={a.area} style={{ padding: "8px 0" }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span>{a.label}</span>
              <span className="muted" style={{ flex: "0 0 auto" }}>{displayScore(a.score, showExact).text}</span>
            </div>
            <div className="bar" style={{ marginTop: 6 }}><div style={{ width: `${a.score}%` }} /></div>
          </div>
        ))}
      </div>
      <div className="card">
        <h2 style={{ marginBottom: 6 }}>Where you align</h2>
        {result.alignments.map((a) => <div className="align" key={a.dimension}><span className="align-dot" /><span>{a.text}</span></div>)}
      </div>
      {result.differences.length > 0 && (
        <div className="card">
          <h2 style={{ marginBottom: 6 }}>Where you differ</h2>
          {result.differences.map((d) => <div className="align" key={d.dimension}><span className="align-dot" style={{ background: "var(--surface-2)", border: "1px solid var(--muted)" }} /><span>{d.text}</span></div>)}
        </div>
      )}
      <p className="muted small">Frequency measures how your answers line up, not who someone is. Treat it as a conversation starter, not a verdict.</p>
    </div>
  );
}
