// Prints the distribution of overall scores across random pairs, to calibrate `calibrate()`.
import { compare } from "../src/lib/engine/score";
import { randomProfile } from "../src/lib/engine/fixtures";

const scores: number[] = [];
for (let i = 0; i < 4000; i++) {
  scores.push(compare(randomProfile(i * 2 + 1), randomProfile(i * 2 + 2), String(i)).overall);
}
scores.sort((a, b) => a - b);
const pct = (p: number) => scores[Math.floor((scores.length - 1) * p)];
console.log({ p5: pct(0.05), p25: pct(0.25), median: pct(0.5), p75: pct(0.75), p95: pct(0.95), under40: scores.filter((s) => s < 40).length / scores.length });
