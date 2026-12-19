"use client";
import { useEffect, useState } from "react";
import { displayScore, TIER_LABELS, type RevealResult, type Tier } from "@/lib/engine/score";
import { MODE_EMOJI, emojiForInterestLabel, type Area } from "@/lib/engine/questions";
import { Wave } from "./Wave";

export const TIER_EMOJI: Record<Tier, string> = { same: "🔥", strong: "⚡", good: "🌈", tuning: "📻", different: "🌗" };
export const AREA_EMOJI: Record<Area, string> = {
  personality: "✨", mind: "🧠", type: "🔤", values: "💛", lifestyle: "🌙", communication: "💬", ambition: "💼",
  relationship: "💘", interests: "🎯", cosmic: "🔮", friendship: "🤝",
};
const CONFETTI_COLORS = ["#ff4d8d", "#ff9f1c", "#ffd23f", "#2ec4b6", "#3a86ff", "#8338ec"];

/** A one-off burst of confetti; more for a better match. */
function Confetti({ score }: { score: number }) {
  const [pieces] = useState(() => {
    const n = score >= 85 ? 90 : score >= 70 ? 60 : 35;
    return Array.from({ length: n }, (_, i) => ({
      left: Math.random() * 100, x: (Math.random() - 0.5) * 160, r: (Math.random() - 0.5) * 900,
      d: 1.8 + Math.random() * 1.6, w: Math.random() * 0.5, round: i % 3 === 0, color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    }));
  });
  const [on, setOn] = useState(true);
  useEffect(() => { const t = setTimeout(() => setOn(false), 4200); return () => clearTimeout(t); }, []);
  if (!on) return null;
  return (
    <div className="confetti" aria-hidden>
      {pieces.map((p, i) => (
        <i key={i} style={{
          left: `${p.left}%`, background: p.color, borderRadius: p.round ? "50%" : undefined, width: p.round ? 11 : undefined, height: p.round ? 11 : undefined,
          ["--x" as string]: `${p.x}px`, ["--r" as string]: `${p.r}deg`, ["--d" as string]: `${p.d}s`, ["--w" as string]: `${p.w}s`,
        }} />
      ))}
    </div>
  );
}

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
      {!low && <Confetti score={result.overall} />}
      <Wave match={result.overall} />
      <div className="score-hero">
        <div className="you-chip">You &amp; {otherName}</div>
        {overall.exact ? (
          <>
            <div className="score-num">{count}%</div>
            <div className="tier-chip">{TIER_EMOJI[result.overallTier]} {TIER_LABELS[result.overallTier]}</div>
          </>
        ) : (
          <>
            <div className="score-emoji">{TIER_EMOJI[result.overallTier]}</div>
            <div className="score-tier">{overall.text}</div>
          </>
        )}
        {low && <div className="muted small" style={{ marginTop: 6 }}>Different wavelengths make for the best conversations.</div>}
      </div>

      <div className="stagger reveal">
        {result.alignments.length > 0 && (
          <div className="card">
            <div className="label" style={{ color: "var(--pink)" }}>{low ? "🤝 Where you meet" : "💞 Strongest alignment"}</div>
            {result.alignments.map((a) => (
              <div className="align" key={a.dimension}><span className="align-dot">{AREA_EMOJI[a.area]}</span><span>{a.text}</span></div>
            ))}
          </div>
        )}

        {result.modes.length > 0 && (
          <div className="modes">
            {result.modes.map((m) => {
              const d = displayScore(m.score, showExact);
              return (
                <div className="mode-tile" key={m.mode}>
                  <span className="e">{MODE_EMOJI[m.mode]}</span>
                  <span className="l">{m.label}</span>
                  <span className="s">{d.exact ? d.text : TIER_EMOJI[m.tier]}</span>
                </div>
              );
            })}
          </div>
        )}

        {result.sharedInterests.length > 0 && (
          <div>
            <div className="label">🎯 You're both into</div>
            <div className="pills">{result.sharedInterests.map((i) => <span className="pill" key={i}>{emojiForInterestLabel(i)} {i}</span>)}</div>
          </div>
        )}

        {result.types && (
          <div className="card" style={{ background: "#d3e4ff" }}>
            <div className="label">🔤 Personality types</div>
            <div className="signs" style={{ font: "700 24px var(--display)" }}>
              {result.types.types.map((t, i) => <span key={t + i}>{i > 0 && <span style={{ color: "var(--pink)", margin: "0 6px" }}>✕</span>}{t}</span>)}
            </div>
            <div style={{ marginTop: 2 }}>{result.types.text}</div>
          </div>
        )}

        {result.cosmic && (
          <div className="card cosmic">
            <div className="label" style={{ color: "#c9b8ff" }}>🔮 Written in the stars</div>
            <div className="signs">
              {result.cosmic.signs.map((sg, i) => <span key={sg}>{i > 0 && <span className="x">✕</span>}{sg}</span>)}
            </div>
            <div style={{ color: "#e6defc", marginTop: 2 }}>{result.cosmic.text}</div>
          </div>
        )}

        {result.starter && (
          <div className="card starter-card">
            <div className="label">💬 Ask each other</div>
            <div className="starter">“{result.starter}”</div>
          </div>
        )}

        {result.lowConfidence ? (
          <div className="muted small">Based on a partial profile. Finishing your assessment sharpens results.</div>
        ) : result.depth < 0.9 && (
          <div className="muted small">Based on {Math.round(result.depth * 100)}% of the full quiz. The deep dive sharpens results.</div>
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
        <div className="label">📊 By area</div>
        {result.areas.map((a) => (
          <div key={a.area} style={{ padding: "8px 0" }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <span>{AREA_EMOJI[a.area]} {a.label}</span>
              <span className="muted" style={{ flex: "0 0 auto" }}>{displayScore(a.score, showExact).text}</span>
            </div>
            <div className="bar" style={{ marginTop: 6 }}><div style={{ width: `${a.score}%` }} /></div>
          </div>
        ))}
      </div>
      <div className="card" style={{ background: "#c9f2ec" }}>
        <div className="label">🤝 Where you align</div>
        {result.alignments.map((a) => <div className="align" key={a.dimension}><span className="align-dot">{AREA_EMOJI[a.area]}</span><span>{a.text}</span></div>)}
      </div>
      {result.differences.length > 0 && (
        <div className="card" style={{ background: "#ffe6c4" }}>
          <div className="label">🌗 Where you differ</div>
          {result.differences.map((d) => <div className="align" key={d.dimension}><span className="align-dot" style={{ background: "#fff" }}>{AREA_EMOJI[d.area]}</span><span>{d.text}</span></div>)}
        </div>
      )}
      <p className="muted small">Frequency measures how your answers line up, not who someone is. Treat it as a conversation starter, not a verdict.</p>
    </div>
  );
}
