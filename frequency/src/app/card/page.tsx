"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import QRCode from "qrcode";
import { api, ApiError } from "@/lib/supabase/browser";
import { Sheet, Avatar } from "@/components/Sheet";

interface Request { exchangeId: string; other: { firstName: string; photoUrl: string | null } }

/** The always-ready card: a QR code that refreshes every 30s, plus incoming reveal requests. */
export default function CardPage() {
  const router = useRouter();
  const [qr, setQr] = useState<string | null>(null);
  const [refreshIn, setRefreshIn] = useState(30_000);
  const [issuedAt, setIssuedAt] = useState(Date.now());
  const [now, setNow] = useState(Date.now());
  const [req, setReq] = useState<Request | null>(null);
  const [name, setName] = useState("");
  const dismissed = useRef(new Set<string>());

  const refresh = useCallback(async () => {
    try {
      const t = await api<{ token: string; refreshInMs: number }>("/api/card/token", { method: "POST" });
      const url = `${window.location.origin}/c/${t.token}`;
      setQr(await QRCode.toDataURL(url, { margin: 0, width: 600, errorCorrectionLevel: "M" }));
      setRefreshIn(t.refreshInMs);
      setIssuedAt(Date.now());
    } catch (e) {
      if (e instanceof ApiError && e.code === "card_not_ready") router.replace("/assess");
    }
  }, [router]);

  useEffect(() => {
    api<{ profile: { first_name: string } | null }>("/api/profile").then((p) => setName(p.profile?.first_name ?? ""));
    refresh();
  }, [refresh]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (now - issuedAt >= refreshIn && document.visibilityState === "visible") refresh();
  }, [now, issuedAt, refreshIn, refresh]);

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

  const left = Math.max(0, 1 - (now - issuedAt) / refreshIn);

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
        <div style={{ fontSize: 22, fontWeight: 700 }}>{name || " "}</div>
        <div className="qr">{qr ? <img src={qr} alt="Your Frequency Card code" /> : <div className="pulse" style={{ width: "100%", height: "100%", background: "#eee", borderRadius: 8 }} />}</div>
        <div className="timer"><div style={{ width: `${left * 100}%` }} /></div>
        <div className="muted small">Let them scan with their camera</div>
      </div>
      <div className="spacer" />

      {req && (
        <Sheet>
          <div className="row" style={{ alignItems: "center", gap: 14 }}>
            <div style={{ flex: "0 0 auto" }}><Avatar name={req.other.firstName} url={req.other.photoUrl} /></div>
            <div><h2>Reveal your Frequency with {req.other.firstName}?</h2></div>
          </div>
          <button className="btn" onClick={() => answer(true)}>Reveal</button>
          <button className="btn secondary" onClick={() => answer(false)}>Not now</button>
          <button className="btn ghost small" onClick={block}>Block {req.other.firstName}</button>
        </Sheet>
      )}
    </main>
  );
}
