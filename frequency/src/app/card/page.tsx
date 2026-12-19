"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import QRCode from "qrcode";
import { api, ApiError } from "@/lib/supabase/browser";
import { Sheet, Avatar } from "@/components/Sheet";

interface Request { exchangeId: string; other: { firstName: string; photoUrl: string | null } }

/** The always-ready card: your permanent QR code, plus incoming reveal requests. */
export default function CardPage() {
  const router = useRouter();
  const [qr, setQr] = useState<string | null>(null);
  const [req, setReq] = useState<Request | null>(null);
  const [name, setName] = useState("");
  const [progress, setProgress] = useState<{ answered: number; total: number } | null>(null);
  const dismissed = useRef(new Set<string>());

  const load = useCallback(async () => {
    try {
      const t = await api<{ token: string }>("/api/card/token");
      const url = `${window.location.origin}/c/${t.token}`;
      setQr(await QRCode.toDataURL(url, { margin: 0, width: 600, errorCorrectionLevel: "M" }));
    } catch (e) {
      if (e instanceof ApiError && e.code === "card_not_ready") router.replace("/assess");
    }
  }, [router]);

  useEffect(() => {
    api<{ profile: { first_name: string } | null; progress: { answered: number; total: number } }>("/api/profile").then((p) => {
      setName(p.profile?.first_name ?? "");
      setProgress(p.progress);
    });
    load();
  }, [load]);

  // Poll for someone scanning this card. (Swap for Supabase Realtime once deployed.)
  useEffect(() => {
    const poll = async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const { requests } = await api<{ requests: Request[] }>("/api/exchanges/incoming");
        const next = requests.find((r) => !dismissed.current.has(r.exchangeId));
        setReq((cur) => cur ?? next ?? null);
      } catch {}
    };
    poll();
    const t = setInterval(poll, 1200);
    return () => clearInterval(t);
  }, []);

  async function answer(accept: boolean) {
    if (!req) return;
    const id = req.exchangeId;
    dismissed.current.add(id);
    setReq(null);
    await api(`/api/exchanges/${id}/respond`, { method: "POST", body: JSON.stringify({ accept }) });
    if (accept) router.push(`/x/${id}`);
  }

  async function block() {
    if (!req) return;
    dismissed.current.add(req.exchangeId);
    await api(`/api/exchanges/${req.exchangeId}/block`, { method: "POST" });
    setReq(null);
  }

  return (
    <main className="screen">
      <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
        <div className="brand" style={{ flex: "0 0 auto" }}><span className="brand-dot" />Frequency</div>
        <div className="row" style={{ flex: "0 0 auto", gap: 16 }}>
          <Link href="/results" className="muted small">Saved</Link>
          <Link href="/settings" className="muted small">Settings</Link>
        </div>
      </div>
      <div className="spacer" />
      <div className="freq-card">
        <span className="sticker">scan me ✨</span>
        <div className="name">{name || " "}</div>
        <div className="qr">{qr ? <img src={qr} alt="Your Frequency Card code" /> : <div className="pulse" style={{ width: "100%", height: "100%", background: "#f3ecff", borderRadius: 8 }} />}</div>
        <div className="hint">Let them scan it. This code is yours to keep 💾</div>
      </div>
      {progress && progress.answered < progress.total && (
        <Link href="/assess?deep=1" className="card" style={{ textDecoration: "none", display: "grid", gap: 6, background: "#fff3bf" }}>
          <div className="label">🔍 Sharpen your matches</div>
          <div>{progress.total - progress.answered} deep-dive questions left. Every one makes your reveals more accurate.</div>
          <div className="bar"><div style={{ width: `${(progress.answered / progress.total) * 100}%` }} /></div>
        </Link>
      )}
      <div className="spacer" />

      {req && (
        <Sheet>
          <div className="row" style={{ alignItems: "center", gap: 14 }}>
            <div style={{ flex: "0 0 auto" }}><Avatar name={req.other.firstName} url={req.other.photoUrl} /></div>
            <div><h2>Reveal your Frequency with {req.other.firstName}?</h2></div>
          </div>
          <button className="btn" onClick={() => answer(true)}>Reveal ✨</button>
          <button className="btn secondary" onClick={() => answer(false)}>Not now</button>
          <button className="btn ghost small" onClick={block}>Block {req.other.firstName}</button>
        </Sheet>
      )}
    </main>
  );
}
