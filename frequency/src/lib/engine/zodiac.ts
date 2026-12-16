// Zodiac: derived from the birthday people already enter, so there's nothing extra to fill in.
// Scoring follows the classic aspects of the zodiac wheel (how many signs apart two people are).
// It's for fun: it carries a small weight and only counts when neither person opted out of astrology.

export type Element = "fire" | "earth" | "air" | "water";

export interface Sign { value: string; label: string; symbol: string; element: Element }

/** In wheel order, starting at Aries. */
export const SIGNS: Sign[] = [
  { value: "aries", label: "Aries", symbol: "♈", element: "fire" },
  { value: "taurus", label: "Taurus", symbol: "♉", element: "earth" },
  { value: "gemini", label: "Gemini", symbol: "♊", element: "air" },
  { value: "cancer", label: "Cancer", symbol: "♋", element: "water" },
  { value: "leo", label: "Leo", symbol: "♌", element: "fire" },
  { value: "virgo", label: "Virgo", symbol: "♍", element: "earth" },
  { value: "libra", label: "Libra", symbol: "♎", element: "air" },
  { value: "scorpio", label: "Scorpio", symbol: "♏", element: "water" },
  { value: "sagittarius", label: "Sagittarius", symbol: "♐", element: "fire" },
  { value: "capricorn", label: "Capricorn", symbol: "♑", element: "earth" },
  { value: "aquarius", label: "Aquarius", symbol: "♒", element: "air" },
  { value: "pisces", label: "Pisces", symbol: "♓", element: "water" },
];

export const SIGN_BY_VALUE: Record<string, Sign> = Object.fromEntries(SIGNS.map((s) => [s.value, s]));

/** First day of each sign, as [month (1-12), day], in wheel order. */
const STARTS: [number, number][] = [
  [3, 21], [4, 20], [5, 21], [6, 21], [7, 23], [8, 23], [9, 23], [10, 23], [11, 22], [12, 22], [1, 20], [2, 19],
];

/** Sun sign from an ISO date (YYYY-MM-DD). */
export function signFromBirthdate(birthdate: string | null | undefined): string | null {
  const m = birthdate?.match(/^\d{4}-(\d{2})-(\d{2})/);
  if (!m) return null;
  const month = Number(m[1]), day = Number(m[2]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return null;
  // Walk the wheel backwards from Pisces; the first sign that has started is the one.
  const md = month * 100 + day;
  let best = 9; // Capricorn covers late December into January.
  let bestStart = -1;
  STARTS.forEach(([sm, sd], i) => {
    const s = sm * 100 + sd;
    if (s <= md && s > bestStart) { best = i; bestStart = s; }
  });
  return SIGNS[best].value;
}

const ELEMENT_LABEL: Record<Element, string> = { fire: "fire", earth: "earth", air: "air", water: "water" };

export interface ZodiacMatch { sim: number; text: string }

/** Compatibility of two signs. Symmetric. */
export function zodiacMatch(a: string, b: string): ZodiacMatch | null {
  const sa = SIGN_BY_VALUE[a], sb = SIGN_BY_VALUE[b];
  if (!sa || !sb) return null;
  const ia = SIGNS.indexOf(sa), ib = SIGNS.indexOf(sb);
  const d = Math.min(Math.abs(ia - ib), 12 - Math.abs(ia - ib));
  switch (d) {
    case 0: return { sim: 1, text: `Two ${sa.label}s: you already know how the other thinks` };
    case 4: return { sim: 0.95, text: `Both ${ELEMENT_LABEL[sa.element]} signs: an easy, natural flow` };
    case 2: return { sim: 0.85, text: `${ELEMENT_LABEL[sa.element][0].toUpperCase() + ELEMENT_LABEL[sa.element].slice(1)} and ${ELEMENT_LABEL[sb.element]}: you feed each other's energy` };
    case 6: return { sim: 0.75, text: "Opposite signs: the classic opposites-attract pair" };
    case 3: return { sim: 0.4, text: "A spicy combo: sparks fly, in both directions" };
    default: return { sim: 0.55, text: "Neighbors on the wheel: different styles, curious about each other" };
  }
}
