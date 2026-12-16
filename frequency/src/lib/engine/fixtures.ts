import { INTEREST_OPTIONS, QUESTIONS } from "./questions";
import { SIGNS } from "./zodiac";
import type { ProfileData } from "./score";

/** Deterministic PRNG for tests and simulations. */
export function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomProfile(seed: number, name = "Test"): ProfileData {
  const r = rng(seed);
  const answers: ProfileData["answers"] = {};
  for (const q of QUESTIONS) {
    if (q.kind === "likert") answers[q.id] = 1 + Math.floor(r() * 5);
    else if (q.kind === "choice") answers[q.id] = q.options[Math.floor(r() * q.options.length)].value;
    else {
      const n = 3 + Math.floor(r() * 6);
      const pool = [...INTEREST_OPTIONS].map((o) => o.value).sort(() => r() - 0.5);
      answers[q.id] = pool.slice(0, n);
    }
  }
  return {
    firstName: name,
    modes: ["friendship", "professional", "romantic"],
    answers,
    romantic: { gender: "woman", interestedIn: ["man", "woman"], age: 30, ageMin: 25, ageMax: 40 },
    zodiac: SIGNS[Math.floor(r() * SIGNS.length)].value,
  };
}
