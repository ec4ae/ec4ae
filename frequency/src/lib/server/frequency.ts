import "server-only";
import { supabaseAdmin, HttpError } from "@/lib/supabase/server";
import { compare, completeness, ENGINE_VERSION, type ProfileData, type RevealResult, type AnswerValue } from "@/lib/engine/score";
import { QUESTION_BY_ID, quizProgress, type Mode, type Area } from "@/lib/engine/questions";
import { signFromBirthdate } from "@/lib/engine/zodiac";

const CONSENT_WINDOW_MS = 60_000;
const DEFERRED_WINDOW_MS = 7 * 24 * 3600_000;
const RETAKE_LIMIT_MS = 7 * 24 * 3600_000;
/** The card goes live once every core question is answered. */
export const CARD_READY_COMPLETENESS = 0.999;

export interface ProfileRow {
  id: string;
  first_name: string;
  photo_url: string | null;
  birthdate: string | null;
  gender: string | null;
  interested_in: string[];
  age_min: number;
  age_max: number;
  modes: Mode[];
  show_exact_scores: boolean;
  quick_accept_until: string | null;
  completeness: number;
  contact: string | null;
}

export function ageFrom(birthdate: string | null, now = new Date()): number | null {
  if (!birthdate) return null;
  const b = new Date(birthdate + "T00:00:00Z");
  let age = now.getUTCFullYear() - b.getUTCFullYear();
  const m = now.getUTCMonth() - b.getUTCMonth();
  if (m < 0 || (m === 0 && now.getUTCDate() < b.getUTCDate())) age--;
  return age;
}

async function loadProfile(userId: string): Promise<{ row: ProfileRow | null; answers: Record<string, AnswerValue>; retaken: Record<string, string> }> {
  const db = supabaseAdmin();
  const [{ data: row }, { data: ans }] = await Promise.all([
    db.from("profiles").select("*").eq("id", userId).maybeSingle(),
    db.from("profile_answers").select("answers, section_retaken_at").eq("user_id", userId).maybeSingle(),
  ]);
  return { row: row as ProfileRow | null, answers: (ans?.answers ?? {}) as Record<string, AnswerValue>, retaken: (ans?.section_retaken_at ?? {}) as Record<string, string> };
}

function toProfileData(row: ProfileRow, answers: Record<string, AnswerValue>): ProfileData {
  const age = ageFrom(row.birthdate);
  return {
    firstName: row.first_name,
    modes: row.modes,
    answers,
    zodiac: signFromBirthdate(row.birthdate),
    romantic: row.gender && age !== null
      ? { gender: row.gender, interestedIn: row.interested_in, age, ageMin: row.age_min, ageMax: row.age_max }
      : null,
  };
}

// ---------------- profile ----------------

export interface ProfileInput {
  firstName?: string;
  birthdate?: string;
  gender?: string | null;
  interestedIn?: string[];
  ageMin?: number;
  ageMax?: number;
  modes?: Mode[];
  showExactScores?: boolean;
  quickAcceptMinutes?: number | null;
  contact?: string | null;
  answers?: Record<string, AnswerValue>;
}

export async function getProfile(userId: string) {
  const { row, answers } = await loadProfile(userId);
  return {
    profile: row, answers,
    cardReady: (row?.completeness ?? 0) >= CARD_READY_COMPLETENESS,
    /** How much of the full quiz (for this person's modes) is answered. */
    progress: quizProgress(answers, row?.modes ?? ["friendship"]),
  };
}

export async function saveProfile(userId: string, input: ProfileInput) {
  const db = supabaseAdmin();
  const { row, answers: prev, retaken } = await loadProfile(userId);

  if (input.birthdate !== undefined) {
    const age = ageFrom(input.birthdate);
    if (age === null || age < 18) throw new HttpError(400, "Frequency is for adults 18 and over.", "underage");
  }
  if (input.modes?.includes("romantic") && !(input.birthdate ?? row?.birthdate)) {
    throw new HttpError(400, "Add your birthdate to turn on Romantic mode.", "birthdate_required");
  }

  // Merge answers, enforcing the 7-day limit on changing a section you've already answered.
  const answers = { ...prev };
  const retakenNow = { ...retaken };
  if (input.answers) {
    const changedAreas = new Set<Area>();
    for (const [id, value] of Object.entries(input.answers)) {
      const q = QUESTION_BY_ID[id];
      if (!q) continue;
      if (prev[id] !== undefined && JSON.stringify(prev[id]) !== JSON.stringify(value)) changedAreas.add(q.area);
      answers[id] = value;
    }
    for (const area of changedAreas) {
      const last = retaken[area] ? Date.parse(retaken[area]) : 0;
      if (Date.now() - last < RETAKE_LIMIT_MS) {
        throw new HttpError(429, `You can change your ${area} answers again in a few days.`, "retake_limit");
      }
      retakenNow[area] = new Date().toISOString();
    }
  }

  const draft: ProfileData = { firstName: input.firstName ?? row?.first_name ?? "", modes: input.modes ?? row?.modes ?? ["friendship"], answers };
  const patch: Record<string, unknown> = {
    id: userId,
    completeness: completeness(draft),
    ...(input.firstName !== undefined && { first_name: input.firstName.trim().slice(0, 40) }),
    ...(input.birthdate !== undefined && { birthdate: input.birthdate }),
    ...(input.gender !== undefined && { gender: input.gender }),
    ...(input.interestedIn !== undefined && { interested_in: input.interestedIn }),
    ...(input.ageMin !== undefined && { age_min: Math.max(18, input.ageMin) }),
    ...(input.ageMax !== undefined && { age_max: input.ageMax }),
    ...(input.modes !== undefined && { modes: input.modes }),
    ...(input.showExactScores !== undefined && { show_exact_scores: input.showExactScores }),
    ...(input.contact !== undefined && { contact: input.contact?.slice(0, 120) ?? null }),
    ...(input.quickAcceptMinutes !== undefined && {
      quick_accept_until: input.quickAcceptMinutes ? new Date(Date.now() + Math.min(input.quickAcceptMinutes, 480) * 60_000).toISOString() : null,
    }),
    ...(input.answers && { answers_updated_at: new Date().toISOString() }),
  };
  const { error } = await db.from("profiles").upsert(patch);
  if (error) throw error;
  if (input.answers) {
    const { error: e2 } = await db.from("profile_answers").upsert({ user_id: userId, answers, section_retaken_at: retakenNow, updated_at: new Date().toISOString() });
    if (e2) throw e2;
  }

  // A newly finished profile releases any deferred reveals waiting on this person.
  if ((patch.completeness as number) >= CARD_READY_COMPLETENESS) {
    await db.from("exchanges").update({ status: "pending" })
      .eq("scanner_id", userId).eq("status", "awaiting_assessment").gt("expires_at", new Date().toISOString());
  }
  return getProfile(userId);
}

// ---------------- card tokens ----------------

/**
 * Each person has one permanent card code, so their QR never changes (it can be printed,
 * saved as a wallpaper or shared). It's a random token, never the user id, and scanning it
 * only *asks* for a reveal: nothing is shown until both people tap Reveal.
 * `reset` swaps in a new code, which makes every old copy of the QR stop working.
 */
export async function getCardToken(userId: string, reset = false) {
  const { row } = await loadProfile(userId);
  if (!row || row.completeness < CARD_READY_COMPLETENESS) throw new HttpError(409, "Finish your core assessment to activate your card.", "card_not_ready");
  const db = supabaseAdmin();
  if (reset) {
    await db.from("card_tokens").delete().eq("user_id", userId);
  } else {
    const { data: existing } = await db.from("card_tokens").select("token").eq("user_id", userId).maybeSingle();
    if (existing) return { token: existing.token as string };
  }
  const { data, error } = await db.from("card_tokens").insert({ user_id: userId }).select("token").single();
  if (error) {
    // Two tabs raced to create the code: use the one that won.
    const { data: won } = await db.from("card_tokens").select("token").eq("user_id", userId).maybeSingle();
    if (won) return { token: won.token as string };
    throw error;
  }
  return { token: data.token as string };
}

// ---------------- exchanges ----------------

export async function scan(scannerId: string, token: string) {
  const db = supabaseAdmin();
  const { data: t } = await db.from("card_tokens").select("user_id").eq("token", token).maybeSingle();
  if (!t) throw new HttpError(410, "This code isn't active anymore. Ask them to show their card again.", "token_expired");
  const ownerId = t.user_id as string;
  if (ownerId === scannerId) throw new HttpError(400, "That's your own card.", "self_scan");

  const [{ data: blocked }, { data: today }] = await Promise.all([
    db.rpc("is_blocked", { a: ownerId, b: scannerId }),
    db.rpc("pair_revealed_today", { a: ownerId, b: scannerId }),
  ]);
  // Blocks are silent: the scanner just sees a generic message.
  if (blocked) throw new HttpError(403, "Not this time.", "unavailable");
  if (today) throw new HttpError(429, "You two already revealed today. Find it in your saved results.", "already_revealed");

  // Both people scanned each other at the same time? Merge into the existing request.
  const { data: existing } = await db.from("exchanges").select("id")
    .in("status", ["pending", "awaiting_assessment"])
    .or(`and(owner_id.eq.${ownerId},scanner_id.eq.${scannerId}),and(owner_id.eq.${scannerId},scanner_id.eq.${ownerId})`)
    .gt("expires_at", new Date().toISOString()).limit(1).maybeSingle();
  if (existing) return { exchangeId: existing.id as string };

  const [{ row: owner }, { row: scanner }] = await Promise.all([loadProfile(ownerId), loadProfile(scannerId)]);
  const scannerReady = (scanner?.completeness ?? 0) >= CARD_READY_COMPLETENESS;
  if (!scanner) await db.from("profiles").insert({ id: scannerId });

  const quickAccept = owner?.quick_accept_until && Date.parse(owner.quick_accept_until) > Date.now();
  const { data, error } = await db.from("exchanges").insert({
    owner_id: ownerId,
    scanner_id: scannerId,
    status: scannerReady ? "pending" : "awaiting_assessment",
    owner_consent: quickAccept ? true : null,
    expires_at: new Date(Date.now() + (scannerReady ? CONSENT_WINDOW_MS : DEFERRED_WINDOW_MS)).toISOString(),
  }).select("id").single();
  if (error) throw error;
  return { exchangeId: data.id as string };
}

/** Pending requests waiting for this user to tap Reveal (shown on the card screen). */
export async function incoming(userId: string) {
  const db = supabaseAdmin();
  const now = new Date().toISOString();
  const { data } = await db.from("exchanges").select("id, owner_id, scanner_id, owner_consent, scanner_consent, created_at")
    .eq("status", "pending").gt("expires_at", now)
    .or(`and(owner_id.eq.${userId},owner_consent.is.null),and(scanner_id.eq.${userId},scanner_consent.is.null)`)
    .order("created_at", { ascending: false }).limit(5);
  const rows = data ?? [];
  const others = await identities(rows.map((r) => (r.owner_id === userId ? r.scanner_id : r.owner_id)));
  return { requests: rows.map((r) => ({ exchangeId: r.id, other: others[r.owner_id === userId ? r.scanner_id : r.owner_id] })) };
}

async function identities(ids: string[]) {
  if (!ids.length) return {} as Record<string, { firstName: string; photoUrl: string | null }>;
  const { data } = await supabaseAdmin().from("profiles").select("id, first_name, photo_url").in("id", ids);
  return Object.fromEntries((data ?? []).map((p) => [p.id, { firstName: p.first_name || "Someone", photoUrl: p.photo_url }]));
}

async function loadExchangeFor(userId: string, exchangeId: string) {
  const { data: x } = await supabaseAdmin().from("exchanges").select("*").eq("id", exchangeId).maybeSingle();
  if (!x || (x.owner_id !== userId && x.scanner_id !== userId)) throw new HttpError(404, "Not found");
  return x;
}

export async function getExchange(userId: string, exchangeId: string) {
  const db = supabaseAdmin();
  const x = await loadExchangeFor(userId, exchangeId);
  const iAmOwner = x.owner_id === userId;
  const otherId = iAmOwner ? x.scanner_id : x.owner_id;
  let status = x.status as string;
  if ((status === "pending" || status === "awaiting_assessment") && Date.parse(x.expires_at) < Date.now()) status = "expired";

  const [others, { row: me }] = await Promise.all([identities([otherId]), loadProfile(userId)]);
  let reveal = null;
  if (status === "revealed") {
    const { data: r } = await db.from("reveals").select("*").eq("exchange_id", exchangeId).single();
    const iAmA = r.user_a === userId;
    const connected = r.connect_a && r.connect_b;
    let otherContact: string | null = null;
    if (connected) otherContact = (await loadProfile(otherId)).row?.contact ?? null;
    reveal = {
      id: r.id as string,
      result: r.result as RevealResult,
      createdAt: r.created_at as string,
      stale: r.stale as boolean,
      saved: (iAmA ? r.saved_a : r.saved_b) as boolean,
      wantsConnect: (iAmA ? r.connect_a : r.connect_b) as boolean,
      connected,
      otherContact,
    };
  }
  return {
    id: x.id as string,
    // A declined request just reads as "not this time" for the other person.
    status: status === "declined" || status === "cancelled" ? "closed" : status,
    other: others[otherId],
    myConsent: (iAmOwner ? x.owner_consent : x.scanner_consent) as boolean | null,
    expiresAt: x.expires_at as string,
    showExactScores: me?.show_exact_scores ?? true,
    reveal,
  };
}

export async function respond(userId: string, exchangeId: string, accept: boolean) {
  const db = supabaseAdmin();
  const x = await loadExchangeFor(userId, exchangeId);
  if (x.status !== "pending" || Date.parse(x.expires_at) < Date.now()) return getExchange(userId, exchangeId);
  const field = x.owner_id === userId ? "owner_consent" : "scanner_consent";
  if (!accept) {
    await db.from("exchanges").update({ [field]: false, status: "declined" }).eq("id", exchangeId).eq("status", "pending");
    return getExchange(userId, exchangeId);
  }
  const { data: updated } = await db.from("exchanges").update({ [field]: true }).eq("id", exchangeId).eq("status", "pending").select("*").single();
  if (updated?.owner_consent && updated?.scanner_consent) await createReveal(updated);
  return getExchange(userId, exchangeId);
}

async function createReveal(x: { id: string; owner_id: string; scanner_id: string }) {
  const db = supabaseAdmin();
  const [a, b] = await Promise.all([loadProfile(x.owner_id), loadProfile(x.scanner_id)]);
  if (!a.row || !b.row) throw new HttpError(409, "Profile missing");
  const result = compare(toProfileData(a.row, a.answers), toProfileData(b.row, b.answers), x.id);
  // `exchange_id` is unique: if both taps race, only one reveal is written.
  await db.from("reveals").upsert(
    { exchange_id: x.id, user_a: x.owner_id, user_b: x.scanner_id, result, engine_version: ENGINE_VERSION },
    { onConflict: "exchange_id", ignoreDuplicates: true },
  );
  await db.from("exchanges").update({ status: "revealed" }).eq("id", x.id);
}

// ---------------- saved results ----------------

async function loadRevealFor(userId: string, revealId: string) {
  const { data: r } = await supabaseAdmin().from("reveals").select("*").eq("id", revealId).maybeSingle();
  if (!r || (r.user_a !== userId && r.user_b !== userId)) throw new HttpError(404, "Not found");
  return r;
}

export async function revealAction(userId: string, revealId: string, action: "save" | "connect" | "delete" | "block" | "report", reason?: string) {
  const db = supabaseAdmin();
  const r = await loadRevealFor(userId, revealId);
  const side = r.user_a === userId ? "a" : "b";
  const otherId = side === "a" ? r.user_b : r.user_a;
  switch (action) {
    case "save":
      await db.from("reveals").update({ [`saved_${side}`]: true }).eq("id", revealId);
      break;
    case "connect":
      await db.from("reveals").update({ [`saved_${side}`]: true, [`connect_${side}`]: true }).eq("id", revealId);
      break;
    case "delete": // removes it for both people
      await db.from("reveals").delete().eq("id", revealId);
      return { deleted: true };
    case "block":
      await db.from("blocks").upsert({ blocker_id: userId, blocked_id: otherId });
      await db.from("reveals").delete().eq("id", revealId);
      return { deleted: true };
    case "report":
      await db.from("reports").insert({ reporter_id: userId, reported_id: otherId, exchange_id: r.exchange_id, reason: reason ?? "unspecified" });
      await db.from("blocks").upsert({ blocker_id: userId, blocked_id: otherId });
      await db.from("reveals").delete().eq("id", revealId);
      return { deleted: true };
  }
  return getExchange(userId, r.exchange_id);
}

/** Block from the consent prompt, before any reveal exists. */
export async function blockFromExchange(userId: string, exchangeId: string) {
  const db = supabaseAdmin();
  const x = await loadExchangeFor(userId, exchangeId);
  const otherId = x.owner_id === userId ? x.scanner_id : x.owner_id;
  await db.from("blocks").upsert({ blocker_id: userId, blocked_id: otherId });
  await db.from("exchanges").update({ status: "cancelled" }).eq("id", exchangeId);
  return { ok: true };
}

export async function listSaved(userId: string) {
  const db = supabaseAdmin();
  const { data } = await db.from("reveals").select("id, exchange_id, user_a, user_b, result, created_at, stale, saved_a, saved_b")
    .or(`and(user_a.eq.${userId},saved_a.eq.true),and(user_b.eq.${userId},saved_b.eq.true)`)
    .order("created_at", { ascending: false }).limit(100);
  const rows = data ?? [];
  const others = await identities(rows.map((r) => (r.user_a === userId ? r.user_b : r.user_a)));
  const { row: me } = await loadProfile(userId);
  return {
    showExactScores: me?.show_exact_scores ?? true,
    results: rows.map((r) => ({
      exchangeId: r.exchange_id as string,
      other: others[r.user_a === userId ? r.user_b : r.user_a],
      overall: (r.result as RevealResult).overall,
      createdAt: r.created_at as string,
      stale: r.stale as boolean,
    })),
  };
}
