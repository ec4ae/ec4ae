"use client";
import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, ApiError } from "@/lib/supabase/browser";
import { Avatar } from "@/components/Sheet";

/** Where a scanned card lands, for both registered and first-time people. */
export default function ScanPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  const router = useRouter();
  const [state, setState] = useState<"loading" | "confirm" | "invite" | "error">("loading");
  const [exchangeId, setExchangeId] = useState<string | null>(null);
  const [other, setOther] = useState<{ firstName: string; photoUrl: string | null } | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [{ exchangeId: id }, profile] = await Promise.all([
          api<{ exchangeId: string }>("/api/scan", { method: "POST", body: JSON.stringify({ token }) }),
          api<{ cardReady: boolean }>("/api/profile"),
        ]);
        setExchangeId(id);
        const x = await api<{ other: { firstName: string; photoUrl: string | null }; myConsent: boolean | null }>(`/api/exchanges/${id}`);
        setOther(x.other);
        if (!profile.cardReady) setState("invite");
        else if (x.myConsent) router.replace(`/x/${id}`);
        else setState("confirm");
      } catch (e) {
        setError(e instanceof ApiError ? e.message : "Something went wrong.");
        setState("error");
      }
    })();
  }, [token, router]);

  async function reveal() {
    if (!exchangeId) return;
    setBusy(true);
    await api(`/api/exchanges/${exchangeId}/respond`, { method: "POST", body: JSON.stringify({ accept: true }) });
    router.replace(`/x/${exchangeId}`);
  }

  if (state === "loading") return <main className="screen center"><div className="brand pulse"><span className="brand-dot" />Tuning in…</div></main>;
  if (state === "error") return (
    <main className="screen center">
      <h1>Hmm.</h1><p className="muted">{error}</p>
      <button className="btn secondary" onClick={() => router.replace("/")}>Open Frequency</button>
    </main>
  );

  return (
    <main className="screen center">
      <div className="spacer" />
      {other && <Avatar name={other.firstName} url={other.photoUrl} />}
      {state === "confirm" ? (
        <>
          <h1>Reveal your Frequency with {other?.firstName}?</h1>
          <p className="muted">They'll be asked too. Nothing is shown unless you both say yes.</p>
          <div className="spacer" />
          <button className="btn" disabled={busy} onClick={reveal}>Reveal ✨</button>
          <button className="btn ghost" onClick={() => api(`/api/exchanges/${exchangeId}/respond`, { method: "POST", body: JSON.stringify({ accept: false }) }).then(() => router.replace("/"))}>Not now</button>
        </>
      ) : (
        <>
          <h1>{other?.firstName} wants to find your frequency.</h1>
          <p className="muted">Take the 5-minute assessment whenever suits you. When you're done, you'll both be asked to reveal. This invite lasts 7 days.</p>
          <div className="spacer" />
          <button className="btn" onClick={() => router.push(`/assess?next=/x/${exchangeId}`)}>Get my Frequency Card</button>
          <button className="btn ghost" onClick={() => router.replace("/")}>Maybe later</button>
        </>
      )}
    </main>
  );
}
