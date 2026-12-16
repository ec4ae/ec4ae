// Frequency compatibility engine.
//
// Pure and deterministic: the same two profiles + the same seed always produce the
// same result, so both phones show exactly the same reveal. It runs on the server
// only (answers are private and never sent to the other person).

import {
  AREA_LABELS, Area, DIMENSIONS, INTEREST_LABEL, INTEREST_STARTERS, MODE_LABELS, Mode,
  PRO_GOAL_FIT, QUESTIONS, QUESTION_BY_ID,
} from "./questions";
import { SIGN_BY_VALUE, zodiacMatch } from "./zodiac";

export const ENGINE_VERSION = "1.1.0";

export type AnswerValue = number | string | string[];

export interface RomanticPrefs {
  /** How the person describes themselves, e.g. "woman", "man", "nonbinary". */
  gender: string;
  /** Who they want to see in Romantic mode. */
  interestedIn: string[];
  age: number;
  ageMin: number;
  ageMax: number;
}

export interface ProfileData {
  firstName: string;
  modes: Mode[];
  answers: Record<string, AnswerValue>;
  romantic?: RomanticPrefs | null;
  /** Sun sign, derived from the birthday on the server (see zodiac.ts). */
  zodiac?: string | null;
}

export type Tier = "same" | "strong" | "good" | "tuning" | "different";

export const TIER_LABELS: Record<Tier, string> = {
  same: "Same frequency",
  strong: "Strong signal",
  good: "Good signal",
  tuning: "Worth tuning in",
  different: "Different frequencies",
};

/** Scores below this are only ever shown as a range, never as a number. */
export const EXACT_SCORE_FLOOR = 40;

export interface Alignment {
  dimension: string;
  area: Area;
  text: string;
  strength: number;
}

export interface RevealResult {
  engineVersion: string;
  overall: number;
  overallTier: Tier;
  modes: { mode: Mode; label: string; score: number; tier: Tier }[];
  alignments: Alignment[]; // top 3
  sharedInterests: string[]; // labels, max 5
  starter: string | null;
  areas: { area: Area; label: string; score: number }[];
  differences: { dimension: string; area: Area; text: string }[];
  /** Sign pairing, shown only when neither person opted out of astrology. Signs are sorted so both phones match. */
  cosmic: { signs: string[]; text: string } | null;
  lowConfidence: boolean;
}

// ---------- helpers ----------

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/** Map raw similarity (0..1) to a 0..100 display score. Calibrated with scripts/simulate-scores.ts
 * so that random pairs land around the middle and identical profiles hit 100. */
export function calibrate(raw: number): number {
  return Math.round(clamp01((raw - 0.28) / 0.6) * 100);
}

export function tierFor(score: number): Tier {
  if (score >= 85) return "same";
  if (score >= 70) return "strong";
  if (score >= 55) return "good";
  if (score >= EXACT_SCORE_FLOOR) return "tuning";
  return "different";
}

/** Small deterministic hash (FNV-1a) so starter choice is stable per pair. */
export function hash(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function weightedMean(items: { value: number; weight: number }[]): number | null {
  const w = items.reduce((s, i) => s + i.weight, 0);
  if (w === 0) return null;
  return items.reduce((s, i) => s + i.value * i.weight, 0) / w;
}

/** Average 1..5 position per likert dimension (reverse items flipped). */
export function dimensionPositions(p: ProfileData): Record<string, number> {
  const sums: Record<string, { s: number; n: number }> = {};
  for (const q of QUESTIONS) {
    if (q.kind !== "likert") continue;
    const v = p.answers[q.id];
    if (typeof v !== "number" || v < 1 || v > 5) continue;
    const val = q.reverse ? 6 - v : v;
    (sums[q.dimension] ??= { s: 0, n: 0 });
    sums[q.dimension].s += val;
    sums[q.dimension].n += 1;
  }
  return Object.fromEntries(Object.entries(sums).map(([d, { s, n }]) => [d, s / n]));
}

export function completeness(p: ProfileData): number {
  const core = QUESTIONS.filter((q) => q.core);
  const answered = core.filter((q) => {
    const v = p.answers[q.id];
    return Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && v !== "";
  });
  return answered.length / core.length;
}

function interestsOf(p: ProfileData): string[] {
  const v = p.answers["i1"];
  return Array.isArray(v) ? v : [];
}

const KIDS_FIT: Record<string, Record<string, number>> = {
  yes: { yes: 1, open: 0.7, no: 0, have: 0.7 },
  open: { yes: 0.7, open: 0.85, no: 0.6, have: 0.8 },
  no: { yes: 0, open: 0.6, no: 1, have: 0.5 },
  have: { yes: 0.7, open: 0.8, no: 0.5, have: 0.9 },
};

const PRO_ALIGN_TEXT: Record<string, string> = {
  "cofounder|cofounder": "You're both looking for a co-founder",
  "mentee|mentor": "One of you wants to mentor; the other is looking for a mentor",
  "hiring|job": "One of you is hiring; the other is looking for a next role",
  "clients|network": "One of you is looking for clients; the other is out to network",
  "clients|hiring": "One of you is looking for clients; the other is hiring",
  "network|network": "You're both here to grow your network",
};

const DIFF_TEXT: Record<string, string> = {
  openness: "One of you loves the new; the other loves the familiar",
  conscientiousness: "One of you plans everything; the other improvises",
  extraversion: "One of you recharges with people; the other with quiet",
  agreeableness: "One of you keeps the peace; the other speaks their mind",
  steadiness: "You handle stress in very different ways",
  family: "Family plays a different role in each of your lives",
  adventure: "One of you craves adventure; the other values stability",
  growth: "You approach personal growth differently",
  community: "You give your time to community differently",
  social_energy: "One of you goes out; the other stays in",
  chronotype: "One of you is up early; the other stays up late",
  spontaneity: "One of you plans; the other is spontaneous",
  activity: "You live at different paces",
  career_drive: "Work means something different to each of you",
  risk: "One of you takes the leap; the other plays it safe",
  head_heart: "One of you follows the head; the other follows the heart",
  big_picture: "One of you dreams big; the other nails the details",
  reflection: "One of you overthinks; the other just goes for it",
  debate: "One of you loves to argue a point; the other would rather not",
  rabbit_holes: "One of you goes down rabbit holes; the other stays on track",
  commitment: "You're looking for different things right now",
  affection: "You show affection in different ways",
};

const DIFF_STARTERS: Record<string, string> = {
  openness: "What's the most out-of-character thing you've each done?",
  extraversion: "What does a perfect Saturday look like for each of you?",
  adventure: "What's the biggest risk you've each taken that paid off?",
  social_energy: "What's the best night you've each had, in or out?",
  chronotype: "What are you each doing at 7am and at midnight?",
  spontaneity: "What's the best unplanned thing that's happened to you?",
  career_drive: "What would you each do if money didn't matter?",
  risk: "What's a bet you'd each make on the future?",
  head_heart: "What's the last decision you each made purely on gut?",
  big_picture: "Where do you each want to be in five years, roughly?",
  debate: "Pick a hill you'd each die on. Defend it.",
  rabbit_holes: "What's the weirdest thing you each looked up this month?",
  reflection: "What's something you each can't stop thinking about lately?",
};

const GENERIC_STARTER = "What's something you've each been excited about lately?";

// ---------- mode gating ----------

/** Romantic is only mutual if each person fits the other's stated preferences. Never scored otherwise. */
export function romanticGate(a: ProfileData, b: ProfileData): boolean {
  const ra = a.romantic, rb = b.romantic;
  if (!ra || !rb) return false;
  const fits = (seeker: RomanticPrefs, other: RomanticPrefs) =>
    seeker.interestedIn.includes(other.gender) && other.age >= seeker.ageMin && other.age <= seeker.ageMax;
  return ra.age >= 18 && rb.age >= 18 && fits(ra, rb) && fits(rb, ra);
}

export function mutualModes(a: ProfileData, b: ProfileData): Mode[] {
  const order: Mode[] = ["romantic", "friendship", "professional"];
  return order.filter((m) => a.modes.includes(m) && b.modes.includes(m) && (m !== "romantic" || romanticGate(a, b)));
}

// ---------- main ----------

interface DimScore { dimension: string; area: Area; sim: number; weight: number; posA?: number; posB?: number }

export function compare(a: ProfileData, b: ProfileData, seed: string): RevealResult {
  const modes = mutualModes(a, b);
  const pa = dimensionPositions(a);
  const pb = dimensionPositions(b);

  // 1. Per-dimension similarity (likert).
  const dims: DimScore[] = [];
  for (const [dimension, info] of Object.entries(DIMENSIONS)) {
    if (pa[dimension] === undefined || pb[dimension] === undefined) continue;
    // Romantic-only dimensions only count when romantic is mutual.
    const q = QUESTIONS.find((x) => x.dimension === dimension);
    if (q?.modeOnly && !modes.includes(q.modeOnly)) continue;
    const sim = 1 - Math.abs(pa[dimension] - pb[dimension]) / 4;
    dims.push({ dimension, area: info.area, sim, weight: info.weight, posA: pa[dimension], posB: pb[dimension] });
  }

  // 2. Choice dimensions.
  const kidsA = a.answers["r3"], kidsB = b.answers["r3"];
  let kidsConflict = false;
  if (modes.includes("romantic") && typeof kidsA === "string" && typeof kidsB === "string") {
    const sim = KIDS_FIT[kidsA]?.[kidsB] ?? 0.5;
    kidsConflict = sim === 0;
    dims.push({ dimension: "kids", area: "relationship", sim, weight: DIMENSIONS.kids.weight });
  }
  let proPair: string | null = null;
  const proA = a.answers["pro1"], proB = b.answers["pro1"];
  if (modes.includes("professional") && typeof proA === "string" && typeof proB === "string") {
    const fit = PRO_GOAL_FIT[proA]?.includes(proB) || PRO_GOAL_FIT[proB]?.includes(proA);
    dims.push({ dimension: "pro_goal", area: "ambition", sim: fit ? 1 : 0.35, weight: DIMENSIONS.pro_goal.weight });
    if (fit) proPair = [proA, proB].sort().join("|");
  }

  // 3. Interests (Dice coefficient, softened so 2-3 shared interests already feel meaningful).
  const ia = interestsOf(a), ib = interestsOf(b);
  const shared = ia.filter((x) => ib.includes(x)).sort((x, y) => (INTEREST_LABEL[x] ?? x).localeCompare(INTEREST_LABEL[y] ?? y));
  let interestSim: number | null = null;
  if (ia.length && ib.length) {
    const dice = (2 * shared.length) / (ia.length + ib.length);
    interestSim = Math.sqrt(dice); // 0.25 dice -> 0.5, 0.5 -> 0.71
    dims.push({ dimension: "interests", area: "interests", sim: interestSim, weight: DIMENSIONS.interests.weight });
  }

  // 3b. Zodiac: only when both have a sign and neither turned astrology off.
  //     Two astrology fans give it more pull; otherwise it's a light, fun nudge.
  const astroA = a.answers["z1"], astroB = b.answers["z1"];
  const astroOn = astroA !== "off" && astroB !== "off";
  const zm = astroOn && a.zodiac && b.zodiac ? zodiacMatch(a.zodiac, b.zodiac) : null;
  const bothLoveAstro = astroA === "love" && astroB === "love";
  let cosmic: RevealResult["cosmic"] = null;
  if (zm) {
    dims.push({ dimension: "zodiac", area: "cosmic", sim: zm.sim, weight: 1 });
    const signs = [a.zodiac!, b.zodiac!].map((z) => `${SIGN_BY_VALUE[z].symbol} ${SIGN_BY_VALUE[z].label}`).sort();
    cosmic = { signs, text: zm.text };
  }

  // 4. Area scores.
  const areaRaw: Partial<Record<Area, number>> = {};
  for (const area of Object.keys(AREA_LABELS) as Area[]) {
    const items = dims.filter((d) => d.area === area && d.dimension !== "pro_goal").map((d) => ({ value: d.sim, weight: d.weight }));
    const m = weightedMean(items);
    if (m !== null) areaRaw[area] = m;
  }

  // 5. Overall core score (mode-agnostic: personality, values, lifestyle, ambition, interests).
  const cosmicWeight = bothLoveAstro ? 0.6 : 0.25;
  const coreAreas: [Area, number][] = [["personality", 1], ["mind", 1], ["values", 1.3], ["lifestyle", 0.9], ["ambition", 0.8], ["interests", 1], ["cosmic", cosmicWeight]];
  const overallRaw = weightedMean(coreAreas.filter(([ar]) => areaRaw[ar] !== undefined).map(([ar, w]) => ({ value: areaRaw[ar]!, weight: w }))) ?? 0;
  const overall = calibrate(overallRaw);

  // 6. Mode scores.
  const dimSim = (d: string) => dims.find((x) => x.dimension === d)?.sim;
  const blend = (parts: [number | undefined, number][]) =>
    weightedMean(parts.filter(([v]) => v !== undefined).map(([v, w]) => ({ value: v!, weight: w }))) ?? 0;
  const modeScores = modes.map((mode) => {
    let raw = 0;
    if (mode === "friendship") {
      raw = blend([[areaRaw.interests, 0.35], [areaRaw.lifestyle, 0.25], [areaRaw.mind, 0.2], [areaRaw.personality, 0.15], [areaRaw.cosmic, cosmicWeight * 0.15]]);
    } else if (mode === "professional") {
      const workStyle = weightedMean([dimSim("conscientiousness"), dimSim("spontaneity")].filter((x): x is number => x !== undefined).map((v) => ({ value: v, weight: 1 })));
      raw = blend([[weightedMean([dimSim("career_drive"), dimSim("risk")].filter((x): x is number => x !== undefined).map((v) => ({ value: v, weight: 1 }))) ?? undefined, 0.35], [dimSim("pro_goal"), 0.3], [workStyle ?? undefined, 0.2], [areaRaw.mind, 0.15], [dimSim("growth"), 0.1]]);
    } else {
      raw = blend([[areaRaw.relationship, 0.3], [areaRaw.values, 0.25], [areaRaw.lifestyle, 0.15], [areaRaw.mind, 0.1], [areaRaw.personality, 0.1], [areaRaw.cosmic, cosmicWeight * 0.25]]);
    }
    let score = calibrate(raw);
    if (mode === "romantic" && kidsConflict) score = Math.min(score, 45);
    return { mode, label: MODE_LABELS[mode], score, tier: tierFor(score) };
  });

  // 7. Top 3 alignments (never sensitive dimensions).
  const candidates: Alignment[] = [];
  for (const d of dims) {
    const info = DIMENSIONS[d.dimension];
    if (info.sensitive) continue;
    if (d.dimension === "interests") {
      if (shared.length >= 2) {
        const names = shared.slice(0, 2).map((x) => (INTEREST_LABEL[x] ?? x).toLowerCase());
        candidates.push({ dimension: "interests", area: "interests", text: `You share a love of ${names[0]} and ${names[1]}`, strength: 0.75 + 0.05 * Math.min(shared.length, 5) });
      }
      continue;
    }
    if (d.dimension === "zodiac") continue; // shown on its own cosmic line
    if (d.dimension === "pro_goal") {
      if (proPair && PRO_ALIGN_TEXT[proPair]) candidates.push({ dimension: "pro_goal", area: "ambition", text: PRO_ALIGN_TEXT[proPair], strength: 0.95 });
      continue;
    }
    if (d.posA === undefined || d.posB === undefined || d.sim < 0.75) continue;
    const mid = (d.posA + d.posB) / 2;
    const extremity = Math.abs(mid - 3) / 2;
    const text = mid >= 3.75 ? info.bothHigh : mid <= 2.25 ? info.bothLow : info.bothMid;
    if (!text) continue;
    candidates.push({ dimension: d.dimension, area: d.area, text, strength: d.sim * (0.6 + 0.4 * extremity) * Math.min(d.weight, 1.3) });
  }
  candidates.sort((x, y) => y.strength - x.strength || x.dimension.localeCompare(y.dimension));
  // Prefer variety: at most 2 alignments from the same area.
  const alignments: Alignment[] = [];
  for (const c of candidates) {
    if (alignments.filter((x) => x.area === c.area).length >= 2) continue;
    alignments.push({ ...c, strength: Math.round(c.strength * 100) / 100 });
    if (alignments.length === 3) break;
  }

  // 8. Differences (for the full report, never sensitive).
  const differences = dims
    .filter((d) => !DIMENSIONS[d.dimension].sensitive && DIFF_TEXT[d.dimension] && d.sim <= 0.5)
    .sort((x, y) => x.sim - y.sim || x.dimension.localeCompare(y.dimension))
    .slice(0, 3)
    .map((d) => ({ dimension: d.dimension, area: d.area, text: DIFF_TEXT[d.dimension] }));

  // 9. Conversation starter: shared interest first, then a playful difference, then generic.
  const h = hash(seed);
  let starter: string | null = null;
  const interestStarters = shared.filter((x) => INTEREST_STARTERS[x]);
  if (interestStarters.length) {
    starter = INTEREST_STARTERS[interestStarters[h % interestStarters.length]];
  } else {
    const diff = differences.find((d) => DIFF_STARTERS[d.dimension]);
    starter = diff ? DIFF_STARTERS[diff.dimension] : GENERIC_STARTER;
  }

  const areas = (Object.keys(areaRaw) as Area[]).map((area) => ({ area, label: AREA_LABELS[area], score: calibrate(areaRaw[area]!) }));

  return {
    engineVersion: ENGINE_VERSION,
    overall,
    overallTier: tierFor(overall),
    modes: modeScores,
    alignments,
    sharedInterests: shared.slice(0, 5).map((x) => INTEREST_LABEL[x] ?? x),
    starter,
    areas,
    differences,
    cosmic,
    lowConfidence: Math.min(completeness(a), completeness(b)) < 0.8,
  };
}

/** How a score should be displayed to a viewer. Low scores are always a range. */
export function displayScore(score: number, showExact: boolean): { text: string; exact: boolean } {
  if (score < EXACT_SCORE_FLOOR || !showExact) return { text: TIER_LABELS[tierFor(score)], exact: false };
  return { text: `${score}%`, exact: true };
}

export { QUESTION_BY_ID };
