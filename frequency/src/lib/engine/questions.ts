// Frequency assessment: the question bank.
//
// Every question belongs to an AREA (used for the full report and for mode weighting)
// and a DIMENSION (the thing two people are compared on). Alignment copy is written
// per dimension so the reveal can say *why* two people match, in plain language.
//
// `sensitive: true` dimensions count toward scores but are NEVER shown in the
// top-3 alignments or used for conversation starters (privacy requirement).

export type Area = "personality" | "mind" | "values" | "lifestyle" | "ambition" | "relationship" | "interests" | "cosmic";

export const AREA_LABELS: Record<Area, string> = {
  personality: "Personality",
  mind: "How you think",
  values: "Values",
  lifestyle: "Lifestyle",
  ambition: "Ambitions",
  relationship: "Relationship outlook",
  interests: "Interests & hobbies",
  cosmic: "Cosmic",
};

export type Mode = "romantic" | "friendship" | "professional";

export const MODE_LABELS: Record<Mode, string> = {
  romantic: "Romantic",
  friendship: "Friendship",
  professional: "Professional",
};

export interface LikertQuestion {
  kind: "likert";
  id: string;
  area: Area;
  dimension: string;
  prompt: string;
  /** Labels for 1 and 5. */
  low: string;
  high: string;
  /** Reverse-scored items flip 1..5 so the dimension always points the same way. */
  reverse?: boolean;
  /** Only asked / only scored when this mode is enabled. */
  modeOnly?: Mode;
  core: boolean;
}

export interface ChoiceQuestion {
  kind: "choice";
  id: string;
  area: Area;
  dimension: string;
  prompt: string;
  options: { value: string; label: string }[];
  modeOnly?: Mode;
  core: boolean;
}

export interface MultiQuestion {
  kind: "multi";
  id: string;
  area: Area;
  dimension: string;
  prompt: string;
  options: { value: string; label: string }[];
  max: number;
  modeOnly?: Mode;
  core: boolean;
}

export type Question = LikertQuestion | ChoiceQuestion | MultiQuestion;

export interface DimensionInfo {
  area: Area;
  weight: number;
  sensitive?: boolean;
  /** Copy when both people sit at the HIGH end. */
  bothHigh: string;
  /** Copy when both people sit at the LOW end. */
  bothLow: string;
  /** Copy when both are in the middle. */
  bothMid: string;
}

export const DIMENSIONS: Record<string, DimensionInfo> = {
  // Personality
  openness: { area: "personality", weight: 1, bothHigh: "You're both drawn to new ideas and experiences", bothLow: "You both value the tried and true", bothMid: "You balance curiosity with comfort the same way" },
  conscientiousness: { area: "personality", weight: 1, bothHigh: "You're both organized and follow through", bothLow: "You both go with the flow", bothMid: "You share a relaxed-but-reliable style" },
  extraversion: { area: "personality", weight: 1, bothHigh: "You both recharge around people", bothLow: "You both recharge with quiet time", bothMid: "You both enjoy people and solitude in equal measure" },
  agreeableness: { area: "personality", weight: 1, bothHigh: "You're both warm and easygoing with others", bothLow: "You both say what you think", bothMid: "You both balance kindness with candor" },
  steadiness: { area: "personality", weight: 1, bothHigh: "You both stay calm under pressure", bothLow: "You both feel things deeply", bothMid: "You handle stress in a similar way" },
  // How you think
  head_heart: { area: "mind", weight: 1, bothHigh: "You both lead with logic", bothLow: "You both trust your gut and your heart", bothMid: "You both weigh head and heart together" },
  big_picture: { area: "mind", weight: 1, bothHigh: "You're both big-picture dreamers", bothLow: "You both sweat the details", bothMid: "You both zoom in and out the same way" },
  reflection: { area: "mind", weight: 0.9, bothHigh: "You both think things through, then think again", bothLow: "You both decide fast and move on", bothMid: "You think before you leap, but you do leap" },
  debate: { area: "mind", weight: 0.9, bothHigh: "You both love a good debate", bothLow: "You both look for common ground over winning", bothMid: "You both enjoy a friendly back-and-forth" },
  rabbit_holes: { area: "mind", weight: 0.9, bothHigh: "You both fall down 2am rabbit holes", bothLow: "You both stay focused on what matters to you", bothMid: "You share the same healthy curiosity" },
  // Values
  family: { area: "values", weight: 1.3, bothHigh: "Family comes first for both of you", bothLow: "You both chart your own path", bothMid: "You give family a similar place in life" },
  adventure: { area: "values", weight: 1, bothHigh: "You both chase adventure", bothLow: "You both value stability and roots", bothMid: "You both like adventure in measured doses" },
  growth: { area: "values", weight: 1, bothHigh: "You're both committed to growing as people", bothLow: "You're both happy with who you are", bothMid: "You approach self-improvement the same way" },
  community: { area: "values", weight: 1, bothHigh: "Giving back matters to you both", bothLow: "You both keep a close, small circle", bothMid: "You both value community without overcommitting" },
  faith: { area: "values", weight: 1.2, sensitive: true, bothHigh: "", bothLow: "", bothMid: "" },
  // Lifestyle
  social_energy: { area: "lifestyle", weight: 1, bothHigh: "You both love a night out", bothLow: "You'd both choose a night in", bothMid: "You both mix nights out and nights in" },
  chronotype: { area: "lifestyle", weight: 0.7, bothHigh: "You're both night owls", bothLow: "You're both early risers", bothMid: "Your daily rhythms line up" },
  spontaneity: { area: "lifestyle", weight: 0.9, bothHigh: "You're both spontaneous", bothLow: "You both like a plan", bothMid: "You both plan loosely and leave room for surprises" },
  activity: { area: "lifestyle", weight: 0.8, bothHigh: "You both live an active life", bothLow: "You both prefer a slower pace", bothMid: "You keep a similar pace" },
  // Ambition
  career_drive: { area: "ambition", weight: 1.2, bothHigh: "You're both driven by big career goals", bothLow: "You both keep work in its place", bothMid: "You both want success and balance" },
  risk: { area: "ambition", weight: 1, bothHigh: "You both take bold bets", bothLow: "You both play the long, steady game", bothMid: "You weigh risk the same way" },
  pro_goal: { area: "ambition", weight: 1, bothHigh: "", bothLow: "", bothMid: "" },
  // Relationship (romantic mode)
  commitment: { area: "relationship", weight: 1.4, bothHigh: "You both want something serious", bothLow: "You're both keeping it light", bothMid: "You're both open to seeing where it goes" },
  kids: { area: "relationship", weight: 1.4, sensitive: true, bothHigh: "", bothLow: "", bothMid: "" },
  affection: { area: "relationship", weight: 0.8, bothHigh: "You both show love openly", bothLow: "You both show love in quieter ways", bothMid: "You express affection in a similar way" },
  // Interests
  interests: { area: "interests", weight: 1.2, bothHigh: "", bothLow: "", bothMid: "" },
  // Cosmic (from birthday; only when neither person opted out of astrology)
  zodiac: { area: "cosmic", weight: 1, bothHigh: "", bothLow: "", bothMid: "" },
  astro: { area: "cosmic", weight: 0, bothHigh: "", bothLow: "", bothMid: "" },
};

export const INTEREST_OPTIONS = [
  { value: "music", label: "Live music" },
  { value: "cooking", label: "Cooking" },
  { value: "travel", label: "Travel" },
  { value: "fitness", label: "Fitness" },
  { value: "hiking", label: "Hiking" },
  { value: "film", label: "Film" },
  { value: "tv", label: "TV series" },
  { value: "reading", label: "Reading" },
  { value: "gaming", label: "Gaming" },
  { value: "art", label: "Art & design" },
  { value: "photography", label: "Photography" },
  { value: "tech", label: "Tech" },
  { value: "startups", label: "Startups" },
  { value: "investing", label: "Investing" },
  { value: "sports_watch", label: "Watching sports" },
  { value: "sports_play", label: "Playing sports" },
  { value: "food", label: "Restaurants & food" },
  { value: "coffee", label: "Coffee" },
  { value: "wine", label: "Wine & cocktails" },
  { value: "fashion", label: "Fashion" },
  { value: "dance", label: "Dancing" },
  { value: "yoga", label: "Yoga & mindfulness" },
  { value: "podcasts", label: "Podcasts" },
  { value: "comedy", label: "Comedy" },
  { value: "volunteering", label: "Volunteering" },
  { value: "pets", label: "Pets" },
  { value: "outdoors", label: "Beach & outdoors" },
  { value: "writing", label: "Writing" },
  { value: "anime", label: "Anime" },
  { value: "board_games", label: "Board games" },
  { value: "karaoke", label: "Karaoke" },
  { value: "festivals", label: "Festivals" },
  { value: "thrifting", label: "Thrifting" },
  { value: "sneakers", label: "Sneakers" },
  { value: "cars", label: "Cars" },
  { value: "gardening", label: "Plants & gardening" },
  { value: "crafts", label: "Crafts & DIY" },
  { value: "astrology", label: "Astrology" },
  { value: "skating", label: "Skating" },
  { value: "camping", label: "Camping" },
  { value: "museums", label: "Museums" },
  { value: "theater", label: "Theater" },
  { value: "true_crime", label: "True crime" },
  { value: "baking", label: "Baking" },
  { value: "music_make", label: "Making music" },
  { value: "concerts_edm", label: "Raves & DJ sets" },
] as const;

export const INTEREST_EMOJI: Record<string, string> = {
  music: "🎤", cooking: "🍳", travel: "✈️", fitness: "💪", hiking: "🥾", film: "🎬", tv: "📺", reading: "📚",
  gaming: "🎮", art: "🎨", photography: "📸", tech: "💻", startups: "🚀", investing: "📈", sports_watch: "🏟️",
  sports_play: "⚽", food: "🍜", coffee: "☕", wine: "🍷", fashion: "👗", dance: "💃", yoga: "🧘", podcasts: "🎧",
  comedy: "😂", volunteering: "🤲", pets: "🐶", outdoors: "🏖️", writing: "✍️", anime: "🍥", board_games: "🎲",
  karaoke: "🎙️", festivals: "🎪", thrifting: "🛍️", sneakers: "👟", cars: "🏎️", gardening: "🪴", crafts: "🧶",
  astrology: "🔮", skating: "🛹", camping: "🏕️", museums: "🏛️", theater: "🎭", true_crime: "🕵️", baking: "🧁",
  music_make: "🎹", concerts_edm: "🪩",
};

/** Emoji for a shared-interest label as it appears in a reveal. */
export function emojiForInterestLabel(label: string): string {
  const o = INTEREST_OPTIONS.find((x) => x.label === label);
  return (o && INTEREST_EMOJI[o.value]) ?? "✨";
}

export const MODE_EMOJI: Record<Mode, string> = { romantic: "💘", friendship: "🤝", professional: "💼" };

export const INTEREST_LABEL: Record<string, string> = Object.fromEntries(
  INTEREST_OPTIONS.map((o) => [o.value, o.label]),
);

/** Conversation starters per interest. Kept deliberately light. */
export const INTEREST_STARTERS: Record<string, string> = {
  music: "What's the best show either of you has ever been to?",
  cooking: "What's the one dish you'd each cook to impress someone?",
  travel: "Where's the next place you each want to go, and why?",
  fitness: "What's your workout of choice right now?",
  hiking: "What's the best trail you've each done?",
  film: "What movie could you each watch on repeat?",
  tv: "What show are you each into right now?",
  reading: "What's the last book that really stuck with you?",
  gaming: "What game have you each sunk the most hours into?",
  art: "Whose work has inspired you most lately?",
  photography: "What's the best photo either of you has taken?",
  tech: "What's a piece of tech you each can't live without?",
  startups: "If you each had to start a company tomorrow, what would it be?",
  investing: "What's the best lesson you've learned about money?",
  sports_watch: "Who are you each rooting for this season?",
  sports_play: "What sport did you each play growing up?",
  food: "What's your go-to spot when someone asks for a recommendation?",
  coffee: "What's your order, and where's the best cup around here?",
  wine: "What's your signature drink?",
  fashion: "What's one piece you'd never part with?",
  dance: "Where's the best place you've ever danced?",
  yoga: "What helps each of you reset after a long week?",
  podcasts: "What podcast would you each recommend first?",
  comedy: "Who's the funniest comedian you've seen live?",
  volunteering: "What cause matters most to each of you?",
  pets: "Show each other your pet's best photo.",
  outdoors: "Beach or mountains, and where exactly?",
  writing: "What are you each writing right now?",
  anime: "What's the anime you'd make the other one watch first?",
  board_games: "What game do you always win at? Prove it.",
  karaoke: "What's your go-to karaoke song? No judging.",
  festivals: "What's the best festival set you've ever caught?",
  thrifting: "What's the best thing you've each found thrifting?",
  sneakers: "What pair are you most proud of?",
  cars: "Dream car, no budget. Go.",
  gardening: "How many plants do you each have, honestly?",
  crafts: "What's the last thing you each made with your hands?",
  astrology: "Big three, go: sun, moon, rising?",
  skating: "What's the trick or spot you're each chasing?",
  camping: "Best place you've each slept under the stars?",
  museums: "What exhibit has stuck with you the longest?",
  theater: "What show would you each see again tomorrow?",
  true_crime: "What case are you each still thinking about?",
  baking: "What's your signature bake?",
  music_make: "What are you each working on right now? Play a bit.",
  concerts_edm: "Who's the best DJ you've ever seen live?",
};

const L = (
  id: string, area: Area, dimension: string, prompt: string, low: string, high: string,
  opts: Partial<Pick<LikertQuestion, "reverse" | "modeOnly" | "core">> = {},
): LikertQuestion => ({ kind: "likert", id, area, dimension, prompt, low, high, core: opts.core ?? true, reverse: opts.reverse, modeOnly: opts.modeOnly });

export const QUESTIONS: Question[] = [
  // Personality, two items per trait (one reversed) for reliability.
  L("p1", "personality", "openness", "I'm always looking for new experiences.", "Not me", "Very me"),
  L("p2", "personality", "openness", "I prefer familiar routines to trying new things.", "Not me", "Very me", { reverse: true }),
  L("p3", "personality", "conscientiousness", "I finish what I start, on time.", "Not me", "Very me"),
  L("p4", "personality", "conscientiousness", "My space is usually a bit chaotic.", "Not me", "Very me", { reverse: true }),
  L("p5", "personality", "extraversion", "Being around people energizes me.", "Not me", "Very me"),
  L("p6", "personality", "extraversion", "After a party, I need quiet time to recover.", "Not me", "Very me", { reverse: true }),
  L("p7", "personality", "agreeableness", "I go out of my way to keep the peace.", "Not me", "Very me"),
  L("p8", "personality", "agreeableness", "I'd rather be honest than polite.", "Not me", "Very me", { reverse: true }),
  L("p9", "personality", "steadiness", "I stay calm when things go wrong.", "Not me", "Very me"),
  L("p10", "personality", "steadiness", "Small setbacks can ruin my day.", "Not me", "Very me", { reverse: true }),
  // How you think
  L("m1", "mind", "head_heart", "Big decision. What wins?", "My heart", "My head"),
  L("m2", "mind", "big_picture", "You're more about…", "The details", "The big picture"),
  L("m3", "mind", "reflection", "After a conversation, I replay it in my head.", "Never", "Every time"),
  L("m4", "mind", "debate", "A friendly argument is…", "Exhausting", "My favorite sport"),
  L("m5", "mind", "rabbit_holes", "How often do you end up deep in a random topic at 2am?", "Rarely", "Constantly"),
  // Values
  L("v1", "values", "family", "How central is family to your life?", "Not central", "Everything"),
  L("v2", "values", "adventure", "Adventure or stability?", "Stability", "Adventure"),
  L("v3", "values", "growth", "How much do you invest in personal growth?", "Very little", "Constantly"),
  L("v4", "values", "community", "How important is giving back to your community?", "Not very", "Essential"),
  L("v5", "values", "faith", "How important is faith or spirituality to you?", "Not at all", "Very"),
  // Lifestyle
  L("l1", "lifestyle", "social_energy", "Friday night: in or out?", "In, always", "Out, always"),
  L("l2", "lifestyle", "chronotype", "Early bird or night owl?", "Early bird", "Night owl"),
  L("l3", "lifestyle", "spontaneity", "Plans or spontaneity?", "Plans", "Spontaneity"),
  L("l4", "lifestyle", "activity", "How active is your typical week?", "Very chill", "Always moving"),
  // Ambition
  L("a1", "ambition", "career_drive", "How driven are you by career goals?", "Work to live", "Live to build"),
  L("a2", "ambition", "risk", "When it comes to big decisions, you…", "Play it safe", "Take the leap"),
  // Interests
  {
    kind: "multi", id: "i1", area: "interests", dimension: "interests",
    prompt: "Pick up to 10 things you're into.", options: [...INTEREST_OPTIONS], max: 10, core: true,
  },
  // Cosmic: your sign comes from your birthday. This only decides whether it counts.
  {
    kind: "choice", id: "z1", area: "cosmic", dimension: "astro", core: true,
    prompt: "Should the stars get a say?",
    options: [
      { value: "love", label: "Yes, I live by my chart" },
      { value: "fun", label: "Sure, for fun" },
      { value: "off", label: "Leave astrology out of it" },
    ],
  },
  // Professional (mode-only)
  {
    kind: "choice", id: "pro1", area: "ambition", dimension: "pro_goal", modeOnly: "professional", core: false,
    prompt: "Professionally, you're mostly looking for…",
    options: [
      { value: "cofounder", label: "A co-founder" },
      { value: "mentor", label: "A mentor" },
      { value: "mentee", label: "Someone to mentor" },
      { value: "hiring", label: "People to hire" },
      { value: "job", label: "My next role" },
      { value: "clients", label: "Clients" },
      { value: "network", label: "Just networking" },
    ],
  },
  // Romantic (mode-only)
  L("r1", "relationship", "commitment", "What are you looking for?", "Something casual", "Something serious", { modeOnly: "romantic", core: false }),
  L("r2", "relationship", "affection", "How do you show affection?", "Quietly", "Openly", { modeOnly: "romantic", core: false }),
  {
    kind: "choice", id: "r3", area: "relationship", dimension: "kids", modeOnly: "romantic", core: false,
    prompt: "Do you want kids someday?",
    options: [
      { value: "yes", label: "Yes" },
      { value: "open", label: "Open to it" },
      { value: "no", label: "No" },
      { value: "have", label: "I have kids" },
    ],
  },
];

export const QUESTION_BY_ID: Record<string, Question> = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));

/** Professional goals that pair well. Symmetric. */
export const PRO_GOAL_FIT: Record<string, string[]> = {
  cofounder: ["cofounder"],
  mentor: ["mentee"],
  mentee: ["mentor"],
  hiring: ["job"],
  job: ["hiring"],
  clients: ["network", "hiring"],
  network: ["network", "clients", "cofounder", "mentor", "mentee", "hiring", "job"],
};
