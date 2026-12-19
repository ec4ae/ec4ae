import { describe, expect, it } from "vitest";
import { compare, displayScore, mutualModes, romanticGate, tierFor, completeness, typeLetters, dimensionPositions, type ProfileData } from "../score";
import { QUESTIONS, quizPlan } from "../questions";
import { randomProfile } from "../fixtures";
import { signFromBirthdate, zodiacMatch } from "../zodiac";

const clone = (p: ProfileData, patch: Partial<ProfileData> = {}): ProfileData => ({ ...structuredClone(p), ...patch });

describe("compare", () => {
  it("is deterministic: same inputs and seed give the same result", () => {
    const a = randomProfile(1), b = randomProfile(2);
    expect(compare(a, b, "x")).toEqual(compare(a, b, "x"));
  });

  it("is symmetric: both phones see the same scores", () => {
    const a = randomProfile(3), b = randomProfile(4);
    const ab = compare(a, b, "s"), ba = compare(b, a, "s");
    expect(ab.overall).toBe(ba.overall);
    expect(ab.modes).toEqual(ba.modes);
    expect(ab.sharedInterests).toEqual(ba.sharedInterests);
    expect(ab.starter).toBe(ba.starter);
  });

  it("scores identical profiles at 100", () => {
    const a = randomProfile(5);
    expect(compare(a, clone(a), "s").overall).toBe(100);
  });

  it("returns at most 3 alignments and 5 shared interests", () => {
    for (let i = 0; i < 200; i++) {
      const r = compare(randomProfile(i), randomProfile(i + 1000), String(i));
      expect(r.alignments.length).toBeLessThanOrEqual(3);
      expect(r.sharedInterests.length).toBeLessThanOrEqual(5);
      expect(r.overall).toBeGreaterThanOrEqual(0);
      expect(r.overall).toBeLessThanOrEqual(100);
    }
  });

  it("never surfaces sensitive dimensions (faith, kids) in alignments or differences", () => {
    for (let i = 0; i < 300; i++) {
      const r = compare(randomProfile(i), randomProfile(i + 5000), String(i));
      const dims = [...r.alignments, ...r.differences].map((x) => x.dimension);
      expect(dims).not.toContain("faith");
      expect(dims).not.toContain("kids");
    }
  });

  it("always produces a conversation starter", () => {
    const a = randomProfile(7), b = randomProfile(8);
    b.answers.i1 = [];
    expect(compare(a, b, "s").starter).toBeTruthy();
  });

  it("caps romantic score when kids answers conflict", () => {
    const a = randomProfile(9);
    const b = clone(a);
    a.answers.r3 = "yes";
    b.answers.r3 = "no";
    const romantic = compare(a, b, "s").modes.find((m) => m.mode === "romantic");
    expect(romantic?.score).toBeLessThanOrEqual(45);
  });
});

describe("modes", () => {
  it("only compares modes both people enabled", () => {
    const a = clone(randomProfile(10), { modes: ["friendship", "romantic"] });
    const b = clone(randomProfile(11), { modes: ["friendship", "professional"] });
    const r = compare(a, b, "s");
    expect(r.modes.map((m) => m.mode)).toEqual(["friendship"]);
  });

  it("never shows romantic when preferences don't match both ways", () => {
    const a = clone(randomProfile(12), { romantic: { gender: "man", interestedIn: ["woman"], age: 30, ageMin: 25, ageMax: 35 } });
    const b = clone(randomProfile(13), { romantic: { gender: "man", interestedIn: ["woman"], age: 30, ageMin: 25, ageMax: 35 } });
    expect(romanticGate(a, b)).toBe(false);
    expect(mutualModes(a, b)).not.toContain("romantic");
    expect(compare(a, b, "s").modes.map((m) => m.mode)).not.toContain("romantic");
  });

  it("respects age ranges and the 18+ rule", () => {
    const base = { gender: "woman", interestedIn: ["woman"], ageMin: 18, ageMax: 99 };
    const a = clone(randomProfile(14), { romantic: { ...base, age: 30 } });
    const b = clone(randomProfile(15), { romantic: { ...base, age: 17 } });
    expect(romanticGate(a, b)).toBe(false);
    const c = clone(randomProfile(16), { romantic: { ...base, age: 30, ageMin: 35 } });
    expect(romanticGate(a, c)).toBe(false);
  });
});

describe("display", () => {
  it("shows low scores as a range, never a number", () => {
    expect(displayScore(23, true)).toEqual({ text: "Different frequencies", exact: false });
    expect(displayScore(72, true)).toEqual({ text: "72%", exact: true });
    expect(displayScore(72, false)).toEqual({ text: "Strong signal", exact: false });
  });

  it("assigns tiers at the right boundaries", () => {
    expect(tierFor(85)).toBe("same");
    expect(tierFor(70)).toBe("strong");
    expect(tierFor(55)).toBe("good");
    expect(tierFor(40)).toBe("tuning");
    expect(tierFor(39)).toBe("different");
  });

  it("flags low confidence for partial profiles", () => {
    const a = randomProfile(17);
    const b = clone(a);
    for (const k of ["p1", "p2", "p3", "p4", "p5", "v1", "v2", "t1", "t2", "l1", "c1", "c2"]) delete b.answers[k];
    expect(completeness(b)).toBeLessThan(0.8);
    expect(compare(a, b, "s").lowConfidence).toBe(true);
  });
});

describe("zodiac", () => {
  it("derives sun signs from birthdays, including the Capricorn wrap", () => {
    expect(signFromBirthdate("1995-01-05")).toBe("capricorn");
    expect(signFromBirthdate("1995-12-25")).toBe("capricorn");
    expect(signFromBirthdate("1995-01-20")).toBe("aquarius");
    expect(signFromBirthdate("1995-03-01")).toBe("pisces");
    expect(signFromBirthdate("1995-03-21")).toBe("aries");
    expect(signFromBirthdate("1995-08-10")).toBe("leo");
    expect(signFromBirthdate(null)).toBeNull();
  });

  it("scores the wheel symmetrically: same element beats a square", () => {
    expect(zodiacMatch("leo", "aries")).toEqual(zodiacMatch("aries", "leo"));
    expect(zodiacMatch("leo", "sagittarius")!.sim).toBeGreaterThan(zodiacMatch("leo", "taurus")!.sim);
  });

  it("shows the sign pairing the same way on both phones", () => {
    const a = clone(randomProfile(20), { zodiac: "leo" });
    const b = clone(randomProfile(21), { zodiac: "aries" });
    a.answers.z1 = "fun"; b.answers.z1 = "love";
    expect(compare(a, b, "s").cosmic).toEqual(compare(b, a, "s").cosmic);
    expect(compare(a, b, "s").cosmic?.signs).toEqual(["♈ Aries", "♌ Leo"]);
  });

  it("leaves astrology out entirely when either person opts out", () => {
    const a = clone(randomProfile(22), { zodiac: "leo" });
    const b = clone(randomProfile(23), { zodiac: "aries" });
    a.answers.z1 = "love"; b.answers.z1 = "off";
    const r = compare(a, b, "s");
    expect(r.cosmic).toBeNull();
    expect(r.areas.map((x) => x.area)).not.toContain("cosmic");
  });

  it("never lists zodiac as one of the top alignments", () => {
    for (let i = 0; i < 200; i++) {
      const r = compare(randomProfile(i), randomProfile(i + 9000), String(i));
      expect(r.alignments.map((x) => x.dimension)).not.toContain("zodiac");
    }
  });
});

describe("how you think", () => {
  it("can surface a thinking-style alignment", () => {
    const a = randomProfile(30);
    const b = clone(a);
    for (const id of ["m1", "m2", "m3", "m4", "m5"]) { a.answers[id] = 5; b.answers[id] = 5; }
    const r = compare(a, b, "s");
    expect(r.areas.find((x) => x.area === "mind")?.score).toBe(100);
  });
});

describe("question bank", () => {
  it("has 100 questions with unique ids, all asked when every mode is on", () => {
    expect(QUESTIONS.length).toBe(100);
    expect(new Set(QUESTIONS.map((q) => q.id)).size).toBe(100);
    const asked = quizPlan(["romantic", "friendship", "professional"]).filter((s) => s.kind === "q");
    expect(asked.length).toBe(100);
  });

  it("asks the quick questions before the checkpoint and the deep dive after", () => {
    const plan = quizPlan(["friendship"]);
    const cp = plan.findIndex((s) => s.kind === "checkpoint");
    plan.forEach((s, i) => {
      if (s.kind !== "q") return;
      expect(s.q.stage === "quick" ? i < cp : i > cp).toBe(true);
    });
  });
});

describe("personality type", () => {
  it("reads four letters from the type questions", () => {
    const p = randomProfile(40);
    for (const id of ["t1", "t3", "t5", "t7", "t9", "t11", "t13", "t15"]) p.answers[id] = 5;
    for (const id of ["t2", "t4", "t6", "t8", "t10", "t12", "t14", "t16"]) p.answers[id] = 1;
    expect(typeLetters(dimensionPositions(p))).toBe("ENTJ");
  });

  it("shows both types the same way on both phones", () => {
    const a = randomProfile(41), b = randomProfile(42);
    expect(compare(a, b, "s").types).toEqual(compare(b, a, "s").types);
  });
});

describe("complementary matching", () => {
  const pro = (seed: number, role: string, lead: number) => {
    const p = clone(randomProfile(seed), { modes: ["professional"] });
    p.answers.w1 = role; p.answers.w4 = lead;
    return p;
  };
  it("scores a visionary and a builder above two visionaries", () => {
    const a = pro(50, "visionary", 5);
    const mixed = compare(a, clone(a, { answers: { ...a.answers, w1: "builder" } }), "s").modes[0].score;
    const same = compare(a, clone(a), "s").modes[0].score;
    expect(mixed).toBeGreaterThan(same);
  });
  it("prefers one leader and one supporter over two leaders", () => {
    const a = pro(51, "builder", 5);
    const two = compare(a, pro(52, "seller", 5), "s").modes[0].score;
    const one = compare(a, pro(52, "seller", 1), "s").modes[0].score;
    expect(one).toBeGreaterThan(two);
  });
});

describe("love and attachment", () => {
  it("calls out when each gives love the way the other likes to get it", () => {
    const a = randomProfile(60), b = randomProfile(61);
    a.answers.r4 = "time"; a.answers.r5 = "words"; b.answers.r4 = "words"; b.answers.r5 = "time";
    const r = compare(a, b, "s");
    expect(r.alignments.map((x) => x.text)).toContain("You each give love the way the other likes to get it");
  });
  it("never shows attachment security in alignments or differences", () => {
    for (let i = 0; i < 200; i++) {
      const r = compare(randomProfile(i), randomProfile(i + 7000), String(i));
      expect([...r.alignments, ...r.differences].map((x) => x.dimension)).not.toContain("security");
    }
  });
});
