import { QUESTIONS } from "../src/lib/engine/questions";
import type { ProfileData } from "../src/lib/engine/score";

// Personas are described by dimension positions (1..5); answers are derived from them.
type Dims = Record<string, number>;
function build(firstName: string, dims: Dims, extra: Partial<ProfileData> & { interests: string[]; pro?: string; kids?: string; astro?: string }): ProfileData {
  const answers: ProfileData["answers"] = {};
  for (const q of QUESTIONS) {
    if (q.kind === "likert" && dims[q.dimension] !== undefined) answers[q.id] = q.reverse ? 6 - dims[q.dimension] : dims[q.dimension];
  }
  answers.i1 = extra.interests;
  if (extra.pro) answers.pro1 = extra.pro;
  if (extra.kids) answers.r3 = extra.kids;
  answers.z1 = extra.astro ?? "fun";
  return { firstName, modes: extra.modes ?? ["friendship"], answers, romantic: extra.romantic ?? null, zodiac: extra.zodiac ?? null };
}

export const PERSONAS: Record<string, ProfileData & { tagline: string }> = {
  ava: { tagline: "Founder, always out, loves travel", ...build("Ava",
    { head_heart: 4, big_picture: 5, reflection: 2, debate: 4, rabbit_holes: 4, openness: 5, conscientiousness: 4, extraversion: 5, agreeableness: 3, steadiness: 4, family: 4, adventure: 5, growth: 5, community: 3, faith: 2, social_energy: 5, chronotype: 4, spontaneity: 4, activity: 4, career_drive: 5, risk: 5, commitment: 4, affection: 4 },
    { zodiac: "leo", astro: "love", interests: ["travel", "music", "startups", "food", "fitness", "coffee"], pro: "cofounder", kids: "open", modes: ["romantic", "friendship", "professional"],
      romantic: { gender: "woman", interestedIn: ["man"], age: 31, ageMin: 27, ageMax: 40 } }) },
  ben: { tagline: "Product designer, weekend hiker", ...build("Ben",
    { head_heart: 3, big_picture: 4, reflection: 3, debate: 3, rabbit_holes: 5, openness: 5, conscientiousness: 4, extraversion: 4, agreeableness: 4, steadiness: 4, family: 4, adventure: 5, growth: 4, community: 3, faith: 2, social_energy: 4, chronotype: 4, spontaneity: 4, activity: 5, career_drive: 4, risk: 4, commitment: 4, affection: 5 },
    { zodiac: "sagittarius", astro: "fun", interests: ["travel", "hiking", "music", "art", "coffee", "startups"], pro: "cofounder", kids: "yes", modes: ["romantic", "friendship", "professional"],
      romantic: { gender: "man", interestedIn: ["woman"], age: 33, ageMin: 26, ageMax: 38 } }) },
  maya: { tagline: "Librarian, homebody, cat person", ...build("Maya",
    { head_heart: 2, big_picture: 2, reflection: 5, debate: 1, rabbit_holes: 4, openness: 2, conscientiousness: 5, extraversion: 1, agreeableness: 5, steadiness: 2, family: 5, adventure: 1, growth: 3, community: 5, faith: 5, social_energy: 1, chronotype: 1, spontaneity: 1, activity: 2, career_drive: 2, risk: 1, commitment: 5, affection: 2 },
    { zodiac: "virgo", astro: "love", interests: ["reading", "yoga", "pets", "writing", "volunteering"], kids: "yes", modes: ["friendship"] }) },
  leo: { tagline: "Startup mentor, golf and wine", ...build("Leo",
    { head_heart: 5, big_picture: 3, reflection: 3, debate: 3, rabbit_holes: 2, openness: 3, conscientiousness: 5, extraversion: 3, agreeableness: 4, steadiness: 5, family: 5, adventure: 3, growth: 4, community: 4, faith: 3, social_energy: 3, chronotype: 2, spontaneity: 2, activity: 3, career_drive: 4, risk: 3 },
    { zodiac: "capricorn", astro: "off", interests: ["startups", "investing", "wine", "sports_play", "food", "podcasts"], pro: "mentor", modes: ["friendship", "professional"] }) },
  sam: { tagline: "Night-owl musician, comedy fan", ...build("Sam",
    { head_heart: 1, big_picture: 4, reflection: 4, debate: 4, rabbit_holes: 5, openness: 5, conscientiousness: 2, extraversion: 4, agreeableness: 3, steadiness: 3, family: 3, adventure: 4, growth: 3, community: 2, faith: 1, social_energy: 5, chronotype: 5, spontaneity: 5, activity: 3, career_drive: 2, risk: 4, commitment: 2, affection: 4 },
    { zodiac: "aquarius", astro: "fun", interests: ["music", "comedy", "film", "gaming", "food", "dance"], pro: "network", modes: ["friendship", "romantic", "professional"],
      romantic: { gender: "nonbinary", interestedIn: ["woman", "man", "nonbinary"], age: 28, ageMin: 24, ageMax: 36 } }) },
};
