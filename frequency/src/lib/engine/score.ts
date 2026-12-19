// Frequency compatibility engine.
//
// Pure and deterministic: the same two profiles + the same seed always produce the
// same result, so both phones show exactly the same reveal. It runs on the server
// only (answers are private and never sent to the other person).

import {
  AREA_LABELS, Area, DIMENSIONS, INTEREST_LABEL, INTEREST_STARTERS, MODE_LABELS, Mode,
  PRO_GOAL_FIT, QUESTIONS, QUESTION_BY_ID, WORK_ROLE_SHORT, quizProgress,
} from "./questions";
import { SIGN_BY_VALUE, zodiacMatch } from "./zodiac";

export const ENGINE_VERSION = "2.0.0";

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
  /** Four-letter personality types (e.g. ENFP), sorted so both phones match. */
  types: { types: string[]; text: string } | null;
  /** Share of the full quiz the less-finished person has answered (0..1). */
  depth: number;
  lowConfidence: boolean;
}

// ---------- helpers ----------

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/** Map raw similarity (0..1) to a 0..100 display score. Calibrated with scripts/simulate-scores.ts
 * so that random pairs land around the middle and identical profiles hit 100. */
export function calibrate(raw: number): number {
  return Math.round(clamp01((raw - 0.44) / 0.36) * 100);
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
  head_heart: "One of you follows the head; the other follows the heart",
  big_picture: "One of you dreams big; the other nails the details",
  reflection: "One of you overthinks; the other just goes for it",
  debate: "One of you loves to argue a point; the other would rather not",
  rabbit_holes: "One of you goes down rabbit holes; the other stays on track",
  family: "Family plays a different role in each of your lives",
  adventure: "One of you craves adventure; the other values stability",
  growth: "You approach personal growth differently",
  community: "You give your time to community differently",
  money: "One of you saves; the other spends",
  honesty: "One of you wants brutal truth; the other leads with kindness",
  tradition: "Traditions matter more to one of you",
  independence: "One of you needs more space than the other",
  health: "Health is a bigger priority for one of you",
  status: "Success and status mean different things to you",
  social_energy: "One of you goes out; the other stays in",
  chronotype: "One of you is up early; the other stays up late",
  spontaneity: "One of you plans; the other is spontaneous",
  activity: "You live at different paces",
  tidiness: "One of you is neat; the other is… less so",
  travel: "One of you wants to roam; the other loves home",
  phone: "One of you is always online; the other isn't",
  drinks: "Going out for drinks means more to one of you",
  pets: "You feel differently about pets at home",
  food: "One of you will eat anything; the other knows their order",
  texting: "One of you texts; the other would rather call",
  conflict_now: "One of you talks it out now; the other needs space first",
  humor: "One of you is silly; the other is dry",
  directness: "One of you says it straight away; the other waits",
  feelings: "One of you talks feelings easily; the other shows them instead",
  teasing: "Teasing lands differently for each of you",
  reply_speed: "One of you replies instantly; the other takes their time",
  career_drive: "Work means something different to each of you",
  risk: "One of you takes the leap; the other plays it safe",
  work_pace: "You work at very different speeds",
  structure: "One of you needs structure; the other thrives without it",
  teamwork: "One of you works best solo; the other on a team",
  mission: "One of you works for the mission; the other for the money",
  feedback: "You like feedback delivered differently",
  always_on: "One of you is always on; the other protects time off",
  commitment: "You're looking for different things right now",
  affection: "You show affection in different ways",
  rel_pace: "You like things to move at different speeds",
  hangout: "You want to see friends at different rhythms",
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
  money: "What's the best thing you've each ever spent money on?",
  travel: "Where's home for you, and where's the farthest you've been?",
  food: "What's the strangest thing you've each eaten?",
  humor: "What's the last thing that made you each laugh out loud?",
  texting: "What's your texting crime? Double texts? Voice notes?",
  work_pace: "What does a great workday look like for each of you?",
  mission: "What problem would you each love to spend your career on?",
  tidiness: "Be honest: what does your place look like right now?",
};

const GENERIC_STARTER = "What's something you've each been excited about lately?";

// ---------- personality type (four letters) ----------

const TYPE_AXES: [string, string, string][] = [["ei", "E", "I"], ["sn", "N", "S"], ["tf", "T", "F"], ["jp", "J", "P"]];

/** Four-letter type from the type-chapter answers, or null if any axis is unanswered. */
export function typeLetters(pos: Record<string, number>): string | null {
  let t = "";
  for (const [dim, high, low] of TYPE_AXES) {
    if (pos[dim] === undefined) return null;
    t += pos[dim] >= 3 ? high : low;
  }
  return t;
}

function typePairText(x: string, y: string): string {
  if (x === y) return "Same type. You just get each other";
  const same = (i: number) => x[i] === y[i];
  if (same(1) && same(2) && same(3)) return "Same wiring, different volume: one of you recharges out, one in";
  if (same(1)) return x[1] === "N" ? "Two intuitives: big ideas and long, winding talks" : "Two realists: you keep each other grounded";
  return "Different lenses: one of you sees what is, the other what could be";
}

// ---------- pair rules for choice questions ----------

const LOVE_LABEL: Record<string, string> = { words: "words", time: "quality time", touch: "affection", gifts: "gifts", acts: "acts of care" };

function workRoleFit(x: string, y: string): number {
  if (x !== y) return 0.95;
  return x === "visionary" ? 0.4 : 0.6;
}

function friendRoleFit(x: string, y: string): number {
  return x === y ? 0.7 : 0.9;
}

const FRIEND_ROLE_SHORT: Record<string, string> = {
  planner: "a planner", listener: "a listener", hype: "a hype person", comedian: "a comedian", adventurer: "the wild-ideas one", host: "a host",
};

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

const str = (v: AnswerValue | undefined): string | null => (typeof v === "string" && v ? v : null);

export function compare(a: ProfileData, b: ProfileData, seed: string): RevealResult {
  const modes = mutualModes(a, b);
  const pa = dimensionPositions(a);
  const pb = dimensionPositions(b);
  const dims: DimScore[] = [];
  const extra: Alignment[] = []; // alignments from choice questions

  // 1. Likert dimensions.
  for (const [dimension, info] of Object.entries(DIMENSIONS)) {
    if (pa[dimension] === undefined || pb[dimension] === undefined) continue;
    const q = QUESTIONS.find((x) => x.dimension === dimension);
    if (q?.modeOnly && !modes.includes(q.modeOnly)) continue;
    if (info.scoreIn && !modes.includes(info.scoreIn)) continue;
    const x = pa[dimension], y = pb[dimension];
    const closeness = 1 - Math.abs(x - y) / 4;
    const sim =
      info.match === "complement" ? clamp01(1 - Math.abs(x + y - 6) / 4)
      : info.match === "secure" ? 0.5 * closeness + 0.5 * (((x + y) / 2 - 1) / 4)
      : closeness;
    dims.push({ dimension, area: info.area, sim, weight: info.weight, posA: x, posB: y });
  }

  // 2. Choice dimensions.
  let kidsConflict = false;
  const kidsA = str(a.answers["r3"]), kidsB = str(b.answers["r3"]);
  if (modes.includes("romantic") && kidsA && kidsB) {
    const sim = KIDS_FIT[kidsA]?.[kidsB] ?? 0.5;
    kidsConflict = sim === 0;
    dims.push({ dimension: "kids", area: "relationship", sim, weight: DIMENSIONS.kids.weight });
  }

  const giveA = str(a.answers["r4"]), getA = str(a.answers["r5"]), giveB = str(b.answers["r4"]), getB = str(b.answers["r5"]);
  if (modes.includes("romantic") && giveA && getA && giveB && getB) {
    const ab = getB === giveA, ba = getA === giveB;
    dims.push({ dimension: "love", area: "relationship", sim: ((ab ? 1 : 0.5) + (ba ? 1 : 0.5)) / 2, weight: DIMENSIONS.love.weight });
    if (ab && ba) {
      const text = giveA === giveB
        ? `You both speak love through ${LOVE_LABEL[giveA]}`
        : "You each give love the way the other likes to get it";
      extra.push({ dimension: "love", area: "relationship", text, strength: 0.97 });
    }
  }

  let proPair: string | null = null;
  const proA = str(a.answers["pro1"]), proB = str(b.answers["pro1"]);
  if (modes.includes("professional") && proA && proB) {
    const fit = PRO_GOAL_FIT[proA]?.includes(proB) || PRO_GOAL_FIT[proB]?.includes(proA);
    dims.push({ dimension: "pro_goal", area: "ambition", sim: fit ? 1 : 0.35, weight: DIMENSIONS.pro_goal.weight });
    if (fit) proPair = [proA, proB].sort().join("|");
  }
  if (proPair && PRO_ALIGN_TEXT[proPair]) extra.push({ dimension: "pro_goal", area: "ambition", text: PRO_ALIGN_TEXT[proPair], strength: 0.96 });

  const roleA = str(a.answers["w1"]), roleB = str(b.answers["w1"]);
  if (modes.includes("professional") && roleA && roleB) {
    const sim = workRoleFit(roleA, roleB);
    dims.push({ dimension: "work_role", area: "ambition", sim, weight: DIMENSIONS.work_role.weight });
    if (roleA !== roleB) {
      const [r1, r2] = [WORK_ROLE_SHORT[roleA], WORK_ROLE_SHORT[roleB]].sort();
      const an = (w: string) => (/^[aeiou]/.test(w) ? "an" : "a");
      const first = an(r1);
      extra.push({ dimension: "work_role", area: "ambition", text: `${first[0].toUpperCase() + first.slice(1)} ${r1} and ${an(r2)} ${r2}: you cover each other's blind spots`, strength: 0.9 });
    }
  }

  const frA = str(a.answers["f1"]), frB = str(b.answers["f1"]);
  if (modes.includes("friendship") && frA && frB) {
    dims.push({ dimension: "friend_role", area: "friendship", sim: friendRoleFit(frA, frB), weight: DIMENSIONS.friend_role.weight });
    if (frA !== frB) {
      const [x, y] = [FRIEND_ROLE_SHORT[frA], FRIEND_ROLE_SHORT[frB]].sort();
      extra.push({ dimension: "friend_role", area: "friendship", text: `${x[0].toUpperCase() + x.slice(1)} and ${y}: a friend group in the making`, strength: 0.78 });
    }
  }

  // 3. Interests (Dice coefficient, softened so 2-3 shared interests already feel meaningful).
  const ia = interestsOf(a), ib = interestsOf(b);
  const shared = ia.filter((x) => ib.includes(x)).sort((x, y) => (INTEREST_LABEL[x] ?? x).localeCompare(INTEREST_LABEL[y] ?? y));
  if (ia.length && ib.length) {
    const dice = (2 * shared.length) / (ia.length + ib.length);
    dims.push({ dimension: "interests", area: "interests", sim: Math.sqrt(dice), weight: DIMENSIONS.interests.weight });
  }

  // 4. Zodiac: only when both have a sign and neither turned astrology off.
  const astroA = a.answers["z1"], astroB = b.answers["z1"];
  const zm = astroA !== "off" && astroB !== "off" && a.zodiac && b.zodiac ? zodiacMatch(a.zodiac, b.zodiac) : null;
  const cosmicWeight = astroA === "love" && astroB === "love" ? 0.6 : 0.25;
  let cosmic: RevealResult["cosmic"] = null;
  if (zm) {
    dims.push({ dimension: "zodiac", area: "cosmic", sim: zm.sim, weight: 1 });
    cosmic = { signs: [a.zodiac!, b.zodiac!].map((z) => `${SIGN_BY_VALUE[z].symbol} ${SIGN_BY_VALUE[z].label}`).sort(), text: zm.text };
  }

  // 5. Four-letter types.
  const ta = typeLetters(pa), tb = typeLetters(pb);
  const types = ta && tb ? { types: [ta, tb].sort(), text: typePairText(ta, tb) } : null;

  // 6. Area scores (dimensions that only count in one mode are left out).
  const areaRaw: Partial<Record<Area, number>> = {};
  for (const area of Object.keys(AREA_LABELS) as Area[]) {
    const items = dims
      .filter((d) => d.area === area && d.dimension !== "pro_goal" && !DIMENSIONS[d.dimension]?.scoreIn)
      .map((d) => ({ value: d.sim, weight: d.weight }));
    const m = weightedMean(items);
    if (m !== null) areaRaw[area] = m;
  }

  // 7. Overall (mode-agnostic).
  const coreAreas: [Area, number][] = [
    ["personality", 1], ["mind", 0.9], ["type", 0.6], ["values", 1.3], ["lifestyle", 0.9],
    ["communication", 0.9], ["ambition", 0.7], ["interests", 1], ["cosmic", cosmicWeight],
  ];
  const overallRaw = weightedMean(coreAreas.filter(([ar]) => areaRaw[ar] !== undefined).map(([ar, w]) => ({ value: areaRaw[ar]!, weight: w }))) ?? 0;
  const overall = calibrate(overallRaw);

  // 8. Mode scores.
  const dimSim = (d: string) => dims.find((x) => x.dimension === d)?.sim;
  const mean = (ds: string[]) => weightedMean(ds.map(dimSim).filter((x): x is number => x !== undefined).map((v) => ({ value: v, weight: 1 }))) ?? undefined;
  const blend = (parts: [number | undefined, number][]) =>
    weightedMean(parts.filter(([v]) => v !== undefined).map(([v, w]) => ({ value: v!, weight: w }))) ?? 0;
  const modeScores = modes.map((mode) => {
    let raw: number;
    if (mode === "friendship") {
      raw = blend([
        [areaRaw.interests, 0.25], [areaRaw.lifestyle, 0.18], [areaRaw.communication, 0.15], [areaRaw.mind, 0.12],
        [areaRaw.personality, 0.1], [areaRaw.values, 0.08], [areaRaw.friendship, 0.12], [areaRaw.cosmic, cosmicWeight * 0.15],
      ]);
    } else if (mode === "professional") {
      raw = blend([
        [mean(["career_drive", "risk"]), 0.2], [dimSim("pro_goal"), 0.2],
        [mean(["work_pace", "structure", "teamwork", "feedback", "always_on", "conscientiousness"]), 0.2],
        [mean(["work_role", "lead"]), 0.15], [areaRaw.mind, 0.1], [mean(["mission", "growth"]), 0.1], [areaRaw.type, 0.05],
      ]);
    } else {
      raw = blend([
        [areaRaw.relationship, 0.25], [dimSim("security"), 0.05], [areaRaw.values, 0.2], [areaRaw.communication, 0.15],
        [areaRaw.lifestyle, 0.1], [areaRaw.personality, 0.1], [areaRaw.mind, 0.05], [areaRaw.type, 0.05], [areaRaw.cosmic, cosmicWeight * 0.25],
      ]);
    }
    let score = calibrate(raw);
    if (mode === "romantic" && kidsConflict) score = Math.min(score, 45);
    return { mode, label: MODE_LABELS[mode], score, tier: tierFor(score) };
  });

  // 9. Top 3 alignments (never sensitive dimensions; type and zodiac have their own lines).
  const candidates: Alignment[] = [...extra];
  for (const d of dims) {
    const info = DIMENSIONS[d.dimension];
    if (!info || info.sensitive) continue;
    if (d.dimension === "interests") {
      if (shared.length >= 2) {
        const names = shared.slice(0, 2).map((x) => (INTEREST_LABEL[x] ?? x).toLowerCase());
        candidates.push({ dimension: "interests", area: "interests", text: `You share a love of ${names[0]} and ${names[1]}`, strength: 0.75 + 0.05 * Math.min(shared.length, 5) });
      }
      continue;
    }
    if (d.posA === undefined || d.posB === undefined || d.sim < 0.75 || info.match === "complement") continue;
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

  // 10. Differences (for the full report, never sensitive).
  const differences = dims
    .filter((d) => !DIMENSIONS[d.dimension]?.sensitive && DIFF_TEXT[d.dimension] && d.sim <= 0.5)
    .sort((x, y) => x.sim - y.sim || x.dimension.localeCompare(y.dimension))
    .slice(0, 4)
    .map((d) => ({ dimension: d.dimension, area: d.area, text: DIFF_TEXT[d.dimension] }));

  // 11. Conversation starter: shared interest first, then a playful difference, then generic.
  const h = hash(seed);
  let starter: string;
  const interestStarters = shared.filter((x) => INTEREST_STARTERS[x]);
  if (interestStarters.length) {
    starter = INTEREST_STARTERS[interestStarters[h % interestStarters.length]];
  } else {
    const diff = differences.find((d) => DIFF_STARTERS[d.dimension]);
    starter = diff ? DIFF_STARTERS[diff.dimension] : GENERIC_STARTER;
  }

  const areas = (Object.keys(areaRaw) as Area[]).map((area) => ({ area, label: AREA_LABELS[area], score: calibrate(areaRaw[area]!) }));
  const progressOf = (p: ProfileData) => { const { answered, total } = quizProgress(p.answers, p.modes); return total ? answered / total : 0; };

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
    types,
    depth: Math.round(Math.min(progressOf(a), progressOf(b)) * 100) / 100,
    lowConfidence: Math.min(completeness(a), completeness(b)) < 0.8,
  };
}

/** How a score should be displayed to a viewer. Low scores are always a range. */
export function displayScore(score: number, showExact: boolean): { text: string; exact: boolean } {
  if (score < EXACT_SCORE_FLOOR || !showExact) return { text: TIER_LABELS[tierFor(score)], exact: false };
  return { text: `${score}%`, exact: true };
}

export { QUESTION_BY_ID };
