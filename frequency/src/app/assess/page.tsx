"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { api, ApiError } from "@/lib/supabase/browser";
import {
  CHAPTERS, MODE_LABELS, MODE_EMOJI, INTEREST_EMOJI, AREA_LABELS, quizPlan, chapterOf,
  type Area, type Mode, type PlanStep,
} from "@/lib/engine/questions";
import { AREA_EMOJI } from "@/components/Reveal";
import type { AnswerValue } from "@/lib/engine/score";
import { SIGN_BY_VALUE, signFromBirthdate } from "@/lib/engine/zodiac";

type Step = PlanStep | { kind: "intro" } | { kind: "done" };

const AREA_COLOR: Record<Area, string> = {
  personality: "var(--pink)", mind: "var(--purple)", type: "var(--blue)", values: "var(--orange)", lifestyle: "var(--mint)",
  communication: "var(--pink)", ambition: "var(--blue)", relationship: "var(--red)", interests: "var(--yellow)",
  cosmic: "var(--navy)", friendship: "var(--mint)",
};
function AreaTag({ area }: { area: Area }) {
  return (
    <span className="area-tag" style={{ background: AREA_COLOR[area], color: area === "interests" ? "var(--ink)" : "#fff" }}>
      {AREA_EMOJI[area]} {AREA_LABELS[area]}
    </span>
  );
}

const DRAFT_KEY = "frequency.assessment.draft";

function AssessInner() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next");
  const editing = params.get("edit") === "1";
  const deep = params.get("deep") === "1";

  const [name, setName] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [modes, setModes] = useState<Mode[]>(["friendship"]);
  const [gender, setGender] = useState("");
  const [interestedIn, setInterestedIn] = useState<string[]>([]);
  const [ageMin, setAgeMin] = useState(18);
  const [ageMax, setAgeMax] = useState(99);
  const [i, setI] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Resume a draft or load the saved profile when editing.
    const draft = typeof window !== "undefined" ? localStorage.getItem(DRAFT_KEY) : null;
    if (draft && !editing) {
      try { const d = JSON.parse(draft); setAnswers(d.answers ?? {}); setName(d.name ?? ""); setBirthdate(d.birthdate ?? ""); } catch {}
    }
    api<{ profile: any; answers: Record<string, AnswerValue> }>("/api/profile").then(({ profile, answers: saved }) => {
      if (!profile) return;
      if (profile.first_name) setName(profile.first_name);
      if (profile.birthdate) setBirthdate(profile.birthdate);
      if (profile.modes?.length) setModes(profile.modes);
      if (profile.gender) setGender(profile.gender);
      if (profile.interested_in) setInterestedIn(profile.interested_in);
      setAgeMin(profile.age_min ?? 18); setAgeMax(profile.age_max ?? 99);
      if (Object.keys(saved).length) setAnswers((a) => ({ ...saved, ...a }));
    }).catch(() => {});
  }, [editing]);

  useEffect(() => {
    localStorage.setItem(DRAFT_KEY, JSON.stringify({ answers, name, birthdate }));
  }, [answers, name, birthdate]);

  const steps: Step[] = useMemo(() => [{ kind: "intro" }, ...quizPlan(modes), { kind: "done" }], [modes]);
  const checkpointAt = steps.findIndex((s) => s.kind === "checkpoint");
  const deepCount = steps.filter((s, k) => k > checkpointAt && s.kind === "q").length;
  const chapterNo = (area: Area) => CHAPTERS.findIndex((c) => c.area === area) + 1;

  // "Sharpen my matches" from the card jumps straight to the deep dive.
  const [jumped, setJumped] = useState(false);
  useEffect(() => {
    if (deep && !jumped && name) { setI(checkpointAt + 1); setJumped(true); }
  }, [deep, jumped, name, checkpointAt]);

  const step = steps[Math.min(i, steps.length - 1)];
  const go = (d: number) => setI((x) => Math.max(0, Math.min(steps.length - 1, x + d)));
  const setAnswer = (id: string, v: AnswerValue, advance = false) => {
    setAnswers((a) => ({ ...a, [id]: v }));
    if (advance) setTimeout(() => go(1), 180);
  };

  async function save(): Promise<boolean> {
    setSaving(true); setError(null);
    try {
      await api("/api/profile", {
        method: "POST",
        body: JSON.stringify({ firstName: name, birthdate, modes, gender: gender || null, interestedIn, ageMin, ageMax, answers }),
      });
      setSaving(false);
      return true;
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "Couldn't save. Try again.");
      setSaving(false);
      return false;
    }
  }

  async function finish() {
    if (!(await save())) return;
    localStorage.removeItem(DRAFT_KEY);
    router.replace(next ?? "/card");
  }

  const progress = (i / (steps.length - 1)) * 100;

  return (
    <main className="screen">
      <div className="row" style={{ alignItems: "center" }}>
        <div className="brand" style={{ flex: "0 0 auto" }}><span className="brand-dot" />Frequency</div>
        <div className="progress"><div style={{ width: `${progress}%` }} /></div>
      </div>

      {step.kind === "intro" && (
        <>
          <div style={{ fontSize: 52 }}>👋</div>
          <h1>{editing ? "Update your frequency" : "Let's make your card!"}</h1>
          <p className="muted">42 quick questions (about 8 minutes) unlock your card. Then there's an optional deep dive, up to 100 in all, for sharper matches. Your answers stay private; people only ever see how you compare.</p>
          <label>First name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="given-name" /></label>
          <label>Birthday<input type="date" value={birthdate} onChange={(e) => setBirthdate(e.target.value)} /></label>
          {(() => {
            const sign = SIGN_BY_VALUE[signFromBirthdate(birthdate) ?? ""];
            return sign ? <div className="small">{sign.symbol} Ooh, a {sign.label}. Noted.</div> : null;
          })()}
          <div className="spacer" />
          <button className="btn" disabled={!name.trim() || !birthdate} onClick={() => go(1)}>Let's go 🚀</button>
        </>
      )}

      {step.kind === "chapter" && (() => {
        const ch = CHAPTERS.find((c) => c.area === step.area)!;
        return (
          <>
            <div className="spacer" />
            <span className="area-tag" style={{ background: AREA_COLOR[ch.area], color: ch.area === "interests" ? "var(--ink)" : "#fff" }}>
              {step.stage === "deep" ? "Deep dive" : `Chapter ${chapterNo(ch.area)} of ${CHAPTERS.length}`}
            </span>
            <div style={{ fontSize: 64 }}>{ch.emoji}</div>
            <h1>{ch.title}</h1>
            <p className="muted">{ch.blurb}</p>
            <div className="small">{step.count} question{step.count === 1 ? "" : "s"}</div>
            <div className="spacer" />
            <button className="btn" onClick={() => go(1)}>Let's go</button>
            <button className="btn ghost" onClick={() => go(-1)}>Back</button>
          </>
        );
      })()}

      {step.kind === "checkpoint" && (
        <>
          <div className="spacer" />
          <div style={{ fontSize: 72 }}>🎉</div>
          <h1>Your card is unlocked!</h1>
          <p className="muted">
            That's the quick start. {deepCount} more questions dig into the details (love life, work style, how you argue) and make every match sharper.
          </p>
          {error && <p style={{ color: "var(--red)" }}>{error}</p>}
          <div className="spacer" />
          <button className="btn" disabled={saving} onClick={async () => { if (await save()) go(1); }}>Keep going 🔍</button>
          <button className="btn secondary" disabled={saving} onClick={finish}>{saving ? "Saving…" : "Show my card for now"}</button>
          <button className="btn ghost" onClick={() => go(-1)}>Back</button>
        </>
      )}

      {step.kind === "q" && step.q.kind === "likert" && (
        <>
          <div className="spacer" />
          <AreaTag area={chapterOf(step.q)} />
          <h1>{step.q.prompt}</h1>
          <div className="likert">
            {[1, 2, 3, 4, 5].map((v) => (
              <button key={v} className={answers[step.q.id] === v ? "on" : ""} onClick={() => setAnswer(step.q.id, v, true)} aria-label={`${v} of 5`}>{v}</button>
            ))}
          </div>
          <div className="scale-labels"><span>{step.q.low}</span><span>{step.q.high}</span></div>
          <div className="spacer" />
          <button className="btn ghost" onClick={() => go(-1)}>Back</button>
        </>
      )}

      {step.kind === "q" && step.q.kind === "choice" && (
        <>
          <AreaTag area={chapterOf(step.q)} />
          <h1>{step.q.prompt}</h1>
          {step.q.options.map((o) => (
            <button key={o.value} className={`choice ${answers[step.q.id] === o.value ? "on" : ""}`} onClick={() => setAnswer(step.q.id, o.value, true)}>{o.label}</button>
          ))}
          <div className="spacer" />
          <button className="btn ghost" onClick={() => go(-1)}>Back</button>
        </>
      )}

      {step.kind === "q" && step.q.kind === "multi" && (() => {
        const q = step.q;
        const sel = (answers[q.id] as string[] | undefined) ?? [];
        return (
          <>
            <AreaTag area={chapterOf(q)} />
            <h1>{q.prompt}</h1>
            <div className="pills">
              {q.options.map((o) => {
                const on = sel.includes(o.value);
                return (
                  <button key={o.value} className={`chip ${on ? "on" : ""}`} disabled={!on && sel.length >= q.max}
                    onClick={() => setAnswer(q.id, on ? sel.filter((x) => x !== o.value) : [...sel, o.value])}>{INTEREST_EMOJI[o.value]} {o.label}</button>
                );
              })}
            </div>
            <div className="spacer" />
            <button className="btn" disabled={sel.length < 3} onClick={() => go(1)}>{sel.length < 3 ? `Pick ${3 - sel.length} more` : `Next (${sel.length}/${q.max})`}</button>
            <button className="btn ghost" onClick={() => go(-1)}>Back</button>
          </>
        );
      })()}

      {step.kind === "modes" && (
        <>
          <h1>What are you open to?</h1>
          <p className="muted">You're only ever compared on modes you both turn on. Change this anytime.</p>
          {(Object.keys(MODE_LABELS) as Mode[]).map((m) => (
            <button key={m} className={`choice ${modes.includes(m) ? "on" : ""}`}
              onClick={() => setModes((cur) => (cur.includes(m) ? cur.filter((x) => x !== m) : [...cur, m]))}>{MODE_EMOJI[m]} {MODE_LABELS[m]}</button>
          ))}
          <div className="spacer" />
          <button className="btn" disabled={!modes.length} onClick={() => go(1)}>Next</button>
          <button className="btn ghost" onClick={() => go(-1)}>Back</button>
        </>
      )}

      {step.kind === "romantic" && (
        <>
          <h1>Romantic mode</h1>
          <p className="muted">Used only to decide whether Romantic is shown. It never changes a score.</p>
          <label>I am
            <select value={gender} onChange={(e) => setGender(e.target.value)}>
              <option value="">Choose</option><option value="woman">A woman</option><option value="man">A man</option><option value="nonbinary">Nonbinary</option>
            </select>
          </label>
          <div className="muted small">Interested in</div>
          <div className="pills">
            {["woman", "man", "nonbinary"].map((g) => (
              <button key={g} className={`chip ${interestedIn.includes(g) ? "on" : ""}`}
                onClick={() => setInterestedIn((c) => (c.includes(g) ? c.filter((x) => x !== g) : [...c, g]))}>{g === "woman" ? "Women" : g === "man" ? "Men" : "Nonbinary people"}</button>
            ))}
          </div>
          <div className="row">
            <label>Age from<input type="number" min={18} max={99} value={ageMin} onChange={(e) => setAgeMin(Number(e.target.value))} /></label>
            <label>to<input type="number" min={18} max={99} value={ageMax} onChange={(e) => setAgeMax(Number(e.target.value))} /></label>
          </div>
          <div className="spacer" />
          <button className="btn" disabled={!gender || !interestedIn.length} onClick={() => go(1)}>Next</button>
          <button className="btn ghost" onClick={() => go(-1)}>Back</button>
        </>
      )}

      {step.kind === "done" && (
        <>
          <div className="spacer" />
          <div style={{ fontSize: 72 }}>🏆</div>
          <h1>You did the whole thing!</h1>
          <p className="muted">Next time you meet someone, open Frequency and let them scan. That's it.</p>
          {error && <p style={{ color: "var(--accent-2)" }}>{error}</p>}
          <div className="spacer" />
          <button className="btn" disabled={saving} onClick={finish}>{saving ? "Saving…" : "Show my card ✨"}</button>
          <button className="btn ghost" onClick={() => go(-1)}>Back</button>
        </>
      )}
    </main>
  );
}

export default function AssessPage() {
  return <Suspense><AssessInner /></Suspense>;
}
