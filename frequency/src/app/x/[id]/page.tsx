"use client";
import { Suspense, use, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { api } from "@/lib/supabase/browser";
import { Reveal, FullReport } from "@/components/Reveal";
import { Avatar, Sheet } from "@/components/Sheet";
import type { RevealResult } from "@/lib/engine/score";

interface ExchangeView {
  id: string;
  status: "pending" | "awaiting_assessment" | "revealed" | "expired" | "closed";
  other: { firstName: string; photoUrl: string | null };
  myConsent: boolean | null;
  showExactScores: boolean;
  reveal: null | {
    id: string; result: RevealResult; stale: boolean; saved: boolean;
    wantsConnect: boolean; connected: boolean; otherContact: string | null;
  };
}

function ExchangeInner({ id }: { id: string }) {
  const router = useRouter();
  const report = useSearchParams().get("report") === "1";
  const [x, setX] = useState<ExchangeView | null>(null);
  const [menu, setMenu] = useState(false);

  const load = useCallback(async () => setX(await api<ExchangeView>(`/api/exchanges/${id}`)), [id]);

  useEffect(() => {
    load();
    const t = setInterval(() => {
      setX((cur) => {
        if (!cur || cur.status === "pending" || cur.status === "awaiting_assessment") load();
        return cur;
      });
    }, 900);
    return () => clearInterval(t);
  }, [load]);

  async function act(action: string) {
    const res = await api<ExchangeView | { deleted: true }>(`/api/reveals/${x!.reveal!.id}`, { method: "POST", body: JSON.stringify({ action }) });
    if ("deleted" in res) router.replace("/card");
    else setX(res);
  }

  async function consent(accept: boolean) {
    setX(await api<ExchangeView>(`/api/exchanges/${id}/respond`, { method: "POST", body: JSON.stringify({ accept }) }));
  }

  if (!x) return <main className="screen center"><div className="brand pulse"><span className="brand-dot" />Tuning in…</div></main>;
  const name = x.other?.firstName ?? "them";

  if (x.status === "revealed" && x.reveal) {
    const r = x.reveal;
    if (report) return (
      <main className="screen">
        <Link href={`/x/${id}`} className="muted small">← Back</Link>
        <h1>You &amp; {name}</h1>
        {r.stale && <p className="muted small">Profiles have changed since this reveal. These are the results from that moment.</p>}
        <FullReport result={r.result} showExact={x.showExactScores} />
      </main>
    );
    return (
      <main className="screen">
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
          <div className="brand" style={{ flex: "0 0 auto" }}><span className="brand-dot" />Frequency</div>
          <button className="btn ghost small" style={{ width: "auto" }} onClick={() => setMenu(true)} aria-label="More">•••</button>
        </div>
        <Reveal result={r.result} otherName={name} showExact={x.showExactScores}>
          {!r.saved ? (
            <div className="row">
              <button className="btn" onClick={() => act("save")}>Save</button>
              <button className="btn secondary" onClick={() => router.replace("/card")}>Done</button>
            </div>
          ) : (
            <div className="reveal">
              <Link className="btn secondary" style={{ textAlign: "center", textDecoration: "none" }} href={`/x/${id}?report=1`}>Full report</Link>
              {r.connected ? (
                <div className="card">You're connected.{r.otherContact ? <> Reach {name} at <strong>{r.otherContact}</strong></> : null}</div>
              ) : r.wantsConnect ? (
                <div className="muted small" style={{ textAlign: "center" }}>You'd like to stay connected. If {name} does too, you'll both see contact details.</div>
              ) : (
                <button className="btn" onClick={() => act("connect")}>Stay connected</button>
              )}
              <button className="btn ghost" onClick={() => router.replace("/card")}>Done</button>
            </div>
          )}
        </Reveal>
        {menu && (
          <Sheet onClose={() => setMenu(false)}>
            <button className="btn secondary" onClick={() => act("delete")}>Delete for both of us</button>
            <button className="btn secondary" onClick={() => act("block")}>Block {name}</button>
            <button className="btn secondary" onClick={() => act("report")}>Report {name}</button>
            <button className="btn ghost" onClick={() => setMenu(false)}>Cancel</button>
          </Sheet>
        )}
      </main>
    );
  }

  return (
    <main className="screen center">
      <div className="spacer" />
      <Avatar name={name} url={x.other?.photoUrl} />
      {x.status === "pending" && x.myConsent === null && (
        <>
          <h1>Reveal your Frequency with {name}?</h1>
          <div className="spacer" />
          <button className="btn" onClick={() => consent(true)}>Reveal ✨</button>
          <button className="btn ghost" onClick={() => consent(false)}>Not now</button>
        </>
      )}
      {x.status === "pending" && x.myConsent === true && (
        <><h1 className="pulse">Waiting for {name}…</h1><p className="muted">As soon as they tap Reveal, it appears on both phones.</p></>
      )}
      {x.status === "awaiting_assessment" && (
        <><h1>Waiting for {name} to finish their assessment</h1><p className="muted">You'll both be asked to reveal when they're done. This invite lasts 7 days.</p></>
      )}
      {(x.status === "expired" || x.status === "closed") && (
        <><h1>Not this time.</h1><p className="muted">No results were created.</p></>
      )}
      <div className="spacer" />
      <button className="btn ghost" onClick={() => router.replace("/card")}>Back to my card</button>
    </main>
  );
}

export default function ExchangePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <Suspense><ExchangeInner id={id} /></Suspense>;
}
