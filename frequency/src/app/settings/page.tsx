"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, ApiError } from "@/lib/supabase/browser";
import { MODE_LABELS, type Mode } from "@/lib/engine/questions";

export default function SettingsPage() {
  const [modes, setModes] = useState<Mode[]>([]);
  const [showExact, setShowExact] = useState(true);
  const [contact, setContact] = useState("");
  const [quickUntil, setQuickUntil] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    api<{ profile: any }>("/api/profile").then(({ profile }) => {
      if (!profile) return;
      setModes(profile.modes ?? []); setShowExact(profile.show_exact_scores); setContact(profile.contact ?? ""); setQuickUntil(profile.quick_accept_until);
    });
  }, []);

  async function save(patch: Record<string, unknown>) {
    try {
      const { profile } = await api<{ profile: any }>("/api/profile", { method: "POST", body: JSON.stringify(patch) });
      setQuickUntil(profile.quick_accept_until); setMsg("Saved");
    } catch (e) {
      setMsg(e instanceof ApiError ? e.message : "Couldn't save");
    }
    setTimeout(() => setMsg(null), 2000);
  }

  const quickOn = quickUntil && Date.parse(quickUntil) > Date.now();

  return (
    <main className="screen">
      <Link href="/card" className="muted small">← My card</Link>
      <h1>Settings</h1>

      <div className="card reveal">
        <h2>Modes</h2>
        <p className="muted small">You're only compared on modes you both have on.</p>
        {(Object.keys(MODE_LABELS) as Mode[]).map((m) => (
          <button key={m} className={`choice ${modes.includes(m) ? "on" : ""}`} onClick={() => {
            const next = modes.includes(m) ? modes.filter((x) => x !== m) : [...modes, m];
            if (!next.length) return;
            setModes(next); save({ modes: next });
          }}>{MODE_LABELS[m]}</button>
        ))}
      </div>

      <div className="card reveal">
        <h2>Scores</h2>
        <button className={`choice ${showExact ? "on" : ""}`} onClick={() => { setShowExact(!showExact); save({ showExactScores: !showExact }); }}>
          {showExact ? "Showing exact percentages" : "Showing ranges only"}
        </button>
      </div>

      <div className="card reveal">
        <h2>Quick mode</h2>
        <p className="muted small">At an event? Skip your own Reveal tap for a while. The other person still has to agree.</p>
        <button className={`choice ${quickOn ? "on" : ""}`} onClick={() => save({ quickAcceptMinutes: quickOn ? null : 120 })}>
          {quickOn ? `On until ${new Date(quickUntil!).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}` : "Turn on for 2 hours"}
        </button>
      </div>

      <div className="card reveal">
        <h2>Stay connected</h2>
        <p className="muted small">Shared only when you both tap Stay connected.</p>
        <input placeholder="Phone, Instagram, LinkedIn…" value={contact} onChange={(e) => setContact(e.target.value)} onBlur={() => save({ contact: contact || null })} />
      </div>

      <Link href="/assess?edit=1" className="btn secondary" style={{ textAlign: "center", textDecoration: "none" }}>Update my answers</Link>
      {msg && <p className="muted small" style={{ textAlign: "center" }}>{msg}</p>}
    </main>
  );
}
