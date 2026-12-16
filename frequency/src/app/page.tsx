"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/supabase/browser";

/** Entry point: send people to the card if it's ready, otherwise to the assessment. */
export default function Home() {
  const router = useRouter();
  useEffect(() => {
    api<{ cardReady: boolean }>("/api/profile")
      .then((p) => router.replace(p.cardReady ? "/card" : "/assess"))
      .catch(() => router.replace("/assess"));
  }, [router]);
  return (
    <main className="screen center">
      <div className="brand"><span className="brand-dot" />Frequency</div>
    </main>
  );
}
