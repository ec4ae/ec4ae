import { QUESTIONS } from "../src/lib/engine/questions";
import type { ProfileData } from "../src/lib/engine/score";

// Personas are described by dimension positions (1..5); answers are derived from them.
type Dims = Record<string, number>;
function build(firstName: string, dims: Dims, extra: Partial<ProfileData> & { interests: string[]; pro?: string; kids?: string; astro?: string; role: string; friend: string; loveGive?: string; loveGet?: string }): ProfileData {
  const answers: ProfileData["answers"] = {};
  for (const q of QUESTIONS) {
    if (q.kind === "likert" && dims[q.dimension] !== undefined) answers[q.id] = q.reverse ? 6 - dims[q.dimension] : dims[q.dimension];
  }
  answers.i1 = extra.interests;
  if (extra.pro) answers.pro1 = extra.pro;
  if (extra.kids) answers.r3 = extra.kids;
  answers.z1 = extra.astro ?? "fun";
  answers.w1 = extra.role;
  answers.f1 = extra.friend;
  if (extra.loveGive) answers.r4 = extra.loveGive;
  if (extra.loveGet) answers.r5 = extra.loveGet;
  return { firstName, modes: extra.modes ?? ["friendship"], answers, romantic: extra.romantic ?? null, zodiac: extra.zodiac ?? null };
}

export const PERSONAS: Record<string, ProfileData & { tagline: string }> = {
  ava: { tagline: "Founder, always out, loves travel", ...build("Ava",
    { ei: 5, sn: 4, tf: 4, jp: 4, money: 4, honesty: 4, tradition: 2, independence: 4, health: 4, status: 4, causes: 3, tidiness: 4, travel: 5, phone: 4, drinks: 4, pets: 2, food: 5, texting: 2, conflict_now: 5, humor: 4, directness: 5, feelings: 3, teasing: 4, reply_speed: 5, work_pace: 5, structure: 3, lead: 5, teamwork: 4, mission: 3, feedback: 5, always_on: 5, security: 4, rel_pace: 4, hangout: 4, head_heart: 4, big_picture: 5, reflection: 2, debate: 4, rabbit_holes: 4, openness: 5, conscientiousness: 4, extraversion: 5, agreeableness: 3, steadiness: 4, family: 4, adventure: 5, growth: 5, community: 3, faith: 2, social_energy: 5, chronotype: 4, spontaneity: 4, activity: 4, career_drive: 5, risk: 5, commitment: 4, affection: 4 },
    { role: "visionary", friend: "planner", loveGive: "words", loveGet: "time", zodiac: "leo", astro: "love", interests: ["travel", "music", "startups", "food", "fitness", "coffee"], pro: "cofounder", kids: "open", modes: ["romantic", "friendship", "professional"],
      romantic: { gender: "woman", interestedIn: ["man"], age: 31, ageMin: 27, ageMax: 40 } }) },
  ben: { tagline: "Product designer, weekend hiker", ...build("Ben",
    { ei: 4, sn: 5, tf: 2, jp: 2, money: 3, honesty: 3, tradition: 2, independence: 3, health: 4, status: 2, causes: 4, tidiness: 3, travel: 5, phone: 3, drinks: 3, pets: 4, food: 4, texting: 3, conflict_now: 4, humor: 4, directness: 3, feelings: 4, teasing: 4, reply_speed: 4, work_pace: 4, structure: 2, lead: 2, teamwork: 5, mission: 5, feedback: 3, always_on: 3, security: 4, rel_pace: 3, hangout: 4, head_heart: 3, big_picture: 4, reflection: 3, debate: 3, rabbit_holes: 5, openness: 5, conscientiousness: 4, extraversion: 4, agreeableness: 4, steadiness: 4, family: 4, adventure: 5, growth: 4, community: 3, faith: 2, social_energy: 4, chronotype: 4, spontaneity: 4, activity: 5, career_drive: 4, risk: 4, commitment: 4, affection: 5 },
    { role: "builder", friend: "adventurer", loveGive: "time", loveGet: "words", zodiac: "sagittarius", astro: "fun", interests: ["travel", "hiking", "music", "art", "coffee", "startups"], pro: "cofounder", kids: "yes", modes: ["romantic", "friendship", "professional"],
      romantic: { gender: "man", interestedIn: ["woman"], age: 33, ageMin: 26, ageMax: 38 } }) },
  maya: { tagline: "Librarian, homebody, cat person", ...build("Maya",
    { ei: 1, sn: 2, tf: 1, jp: 5, money: 1, honesty: 2, tradition: 5, independence: 2, health: 3, status: 1, causes: 4, tidiness: 5, travel: 1, phone: 2, drinks: 1, pets: 5, food: 2, texting: 1, conflict_now: 2, humor: 2, directness: 2, feelings: 3, teasing: 1, reply_speed: 3, work_pace: 2, structure: 5, lead: 2, teamwork: 3, mission: 5, feedback: 1, always_on: 1, security: 3, rel_pace: 1, hangout: 3, head_heart: 2, big_picture: 2, reflection: 5, debate: 1, rabbit_holes: 4, openness: 2, conscientiousness: 5, extraversion: 1, agreeableness: 5, steadiness: 2, family: 5, adventure: 1, growth: 3, community: 5, faith: 5, social_energy: 1, chronotype: 1, spontaneity: 1, activity: 2, career_drive: 2, risk: 1, commitment: 5, affection: 2 },
    { role: "operator", friend: "listener", loveGive: "acts", loveGet: "acts", zodiac: "virgo", astro: "love", interests: ["reading", "yoga", "pets", "writing", "volunteering"], kids: "yes", modes: ["friendship"] }) },
  leo: { tagline: "Startup mentor, golf and wine", ...build("Leo",
    { ei: 3, sn: 2, tf: 4, jp: 5, money: 2, honesty: 4, tradition: 4, independence: 3, health: 4, status: 4, causes: 2, tidiness: 5, travel: 3, phone: 3, drinks: 4, pets: 3, food: 3, texting: 4, conflict_now: 3, humor: 2, directness: 4, feelings: 2, teasing: 2, reply_speed: 3, work_pace: 3, structure: 5, lead: 4, teamwork: 4, mission: 3, feedback: 4, always_on: 3, hangout: 3, head_heart: 5, big_picture: 3, reflection: 3, debate: 3, rabbit_holes: 2, openness: 3, conscientiousness: 5, extraversion: 3, agreeableness: 4, steadiness: 5, family: 5, adventure: 3, growth: 4, community: 4, faith: 3, social_energy: 3, chronotype: 2, spontaneity: 2, activity: 3, career_drive: 4, risk: 3 },
    { role: "operator", friend: "host", zodiac: "capricorn", astro: "off", interests: ["startups", "investing", "wine", "sports_play", "food", "podcasts"], pro: "mentor", modes: ["friendship", "professional"] }) },
  sam: { tagline: "Night-owl musician, comedy fan", ...build("Sam",
    { ei: 4, sn: 5, tf: 1, jp: 1, money: 5, honesty: 3, tradition: 1, independence: 5, health: 2, status: 2, causes: 4, tidiness: 1, travel: 4, phone: 5, drinks: 5, pets: 3, food: 5, texting: 1, conflict_now: 2, humor: 5, directness: 3, feelings: 4, teasing: 5, reply_speed: 2, work_pace: 3, structure: 1, lead: 2, teamwork: 3, mission: 4, feedback: 2, always_on: 2, security: 2, rel_pace: 5, hangout: 5, head_heart: 1, big_picture: 4, reflection: 4, debate: 4, rabbit_holes: 5, openness: 5, conscientiousness: 2, extraversion: 4, agreeableness: 3, steadiness: 3, family: 3, adventure: 4, growth: 3, community: 2, faith: 1, social_energy: 5, chronotype: 5, spontaneity: 5, activity: 3, career_drive: 2, risk: 4, commitment: 2, affection: 4 },
    { role: "creative", friend: "comedian", loveGive: "touch", loveGet: "words", zodiac: "aquarius", astro: "fun", interests: ["music", "comedy", "film", "gaming", "food", "dance"], pro: "network", modes: ["friendship", "romantic", "professional"],
      romantic: { gender: "nonbinary", interestedIn: ["woman", "man", "nonbinary"], age: 28, ageMin: 24, ageMax: 36 } }) },
};
