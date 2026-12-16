"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/supabase/browser";
import { displayScore } from "@/lib/engine/score";
import { Avatar } from "@/components/Sheet";

interface Saved { exchangeId: string; other: { firstName: string; photoUrl: string | null }; overall: number; createdAt: string; stale: boolean }

export default function ResultsPage() {
  const [data, setData] = useState<{ results: Saved[]; showExactScores: boolean } | null>(null);
  useEffect(() => { api<{ results: Saved[]; showExactScores: boolean }>("/api/results").then(setData); }, []);
  return (
    <main className="screen">
      <Link href="/card" className="muted small">← My card</Link>
      <h1>Saved</h1>
      {!data ? <p className="muted pulse">Loading…</p> : data.results.length === 0 ? (
        <p className="muted">No saved results yet. After a reveal, tap Save to keep it here.</p>
      ) : data.results.map((r) => (
        <Link key={r.exchangeId} href={`/x/${r.exchangeId}`} className="card row" style={{ alignItems: "center", textDecoration: "none" }}>
          <div style={{ flex: "0 0 auto" }}><Avatar name={r.other.firstName} url={r.other.photoUrl} /></div>
          <div>
            <div style={{ fontWeight: 650 }}>{r.other.firstName}</div>
            <div className="muted small">{new Date(r.createdAt).toLocaleDateString()}{r.stale ? " · profiles changed" : ""}</div>
          </div>
          <div style={{ flex: "0 0 auto", fontWeight: 700 }}>{displayScore(r.overall, data.showExactScores).text}</div>
        </Link>
      ))}
    </main>
  );
}
