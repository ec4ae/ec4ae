// Frequency assessment: the question bank (100 questions).
//
// Every question belongs to an AREA (a chapter of the quiz, used for the full report and
// mode weighting) and a DIMENSION (the thing two people are compared on). Several questions
// can feed the same dimension; their answers are averaged, which makes it more reliable.
//
// The quiz has two stages:
//   - "quick": the 42 questions (plus a few per mode) that unlock the card.
//   - "deep":  the rest. Optional, but every answer sharpens matches.
//
// The frameworks behind it:
//   - Big Five (openness, conscientiousness, extraversion, agreeableness, emotional steadiness):
//     the best-researched personality model.
//   - Four-letter type (E/I, S/N, T/F, J/P), the popular 16-type idea. Shown as letters on the reveal.
//     (We don't use the "Myers-Briggs"/"MBTI" names: they're trademarks.)
//   - Thinking style, values, lifestyle, communication and conflict style.
//   - Work & business: drive, risk, pace, structure, and complementary roles (a visionary needs a builder).
//   - Romantic: commitment, kids, how you show love, attachment security, pace.
//   - Friendship: the role you play in a group, how often you like to hang out.
//   - Zodiac, from the birthday (see zodiac.ts), for people who want it.
//
// `sensitive` dimensions count toward scores but are NEVER shown in alignments, differences
// or starters (privacy requirement).

export type Area =
  | "personality" | "mind" | "type" | "values" | "lifestyle" | "communication"
  | "ambition" | "interests" | "cosmic" | "relationship" | "friendship";

export const AREA_LABELS: Record<Area, string> = {
  personality: "Personality",
  mind: "How you think",
  type: "Personality type",
  values: "Values",
  lifestyle: "Lifestyle",
  communication: "Talk & conflict",
  ambition: "Work & business",
  interests: "Interests & hobbies",
  cosmic: "Cosmic",
  relationship: "Relationship outlook",
  friendship: "Friendship style",
};

export type Mode = "romantic" | "friendship" | "professional";

export const MODE_LABELS: Record<Mode, string> = {
  romantic: "Romantic",
  friendship: "Friendship",
  professional: "Professional",
};

export const MODE_EMOJI: Record<Mode, string> = { romantic: "💘", friendship: "🤝", professional: "💼" };

export type Stage = "quick" | "deep";

/** Quiz chapters, in order. Each is one area. */
export const CHAPTERS: { area: Area; title: string; emoji: string; blurb: string }[] = [
  { area: "personality", title: "Your vibe", emoji: "✨", blurb: "The core of who you are. Go with your gut." },
  { area: "mind", title: "How you think", emoji: "🧠", blurb: "How you decide, argue and get curious." },
  { area: "type", title: "Your four letters", emoji: "🔤", blurb: "These work out your personality type, like ENFP or ISTJ." },
  { area: "values", title: "What matters", emoji: "💛", blurb: "The stuff that makes or breaks it long term." },
  { area: "lifestyle", title: "Day to day", emoji: "🌙", blurb: "How you actually live." },
  { area: "communication", title: "Talk & conflict", emoji: "💬", blurb: "How you text, joke and fight (nicely)." },
  { area: "ambition", title: "Work & business", emoji: "💼", blurb: "Drive, pace, and the role you play on a team." },
  { area: "interests", title: "Into & stars", emoji: "🎯", blurb: "What you love, and whether the stars get a say." },
  { area: "relationship", title: "Love life", emoji: "💘", blurb: "Only used for Romantic matches." },
  { area: "friendship", title: "Friend mode", emoji: "🤝", blurb: "Only used for Friendship matches." },
];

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
  stage: Stage;
  /** Needed for the card to go live (quick stage, not mode-specific). */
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
  stage: Stage;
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
  stage: Stage;
  core: boolean;
}

export type Question = LikertQuestion | ChoiceQuestion | MultiQuestion;

export interface DimensionInfo {
  area: Area;
  weight: number;
  sensitive?: boolean;
  /**
   * How two answers are compared. "similar" (default): closer is better.
   * "complement": opposite ends fit best (one leads, one supports).
   * "secure": closer is better, and both being high (secure) is better still.
   */
  match?: "similar" | "complement" | "secure";
  /** Only counts toward this mode's score, not the area or overall scores. */
  scoreIn?: Mode;
  /** Copy when both people sit at the HIGH end. Empty: never shown as an alignment. */
  bothHigh: string;
  /** Copy when both people sit at the LOW end. */
  bothLow: string;
  /** Copy when both are in the middle. */
  bothMid: string;
}

const D = (area: Area, weight: number, bothHigh = "", bothLow = "", bothMid = "", extra: Partial<DimensionInfo> = {}): DimensionInfo =>
  ({ area, weight, bothHigh, bothLow, bothMid, ...extra });

export const DIMENSIONS: Record<string, DimensionInfo> = {
  // Personality (Big Five)
  openness: D("personality", 1, "You're both drawn to new ideas and experiences", "You both value the tried and true", "You balance curiosity with comfort the same way"),
  conscientiousness: D("personality", 1, "You're both organized and follow through", "You both go with the flow", "You share a relaxed-but-reliable style"),
  extraversion: D("personality", 1, "You both recharge around people", "You both recharge with quiet time", "You both enjoy people and solitude in equal measure"),
  agreeableness: D("personality", 1, "You're both warm and easygoing with others", "You both say what you think", "You both balance kindness with candor"),
  steadiness: D("personality", 1.1, "You both stay calm under pressure", "You both feel things deeply", "You handle stress in a similar way"),
  // How you think
  head_heart: D("mind", 1, "You both lead with logic", "You both trust your gut and your heart", "You both weigh head and heart together"),
  big_picture: D("mind", 1, "You're both big-picture dreamers", "You both sweat the details", "You both zoom in and out the same way"),
  reflection: D("mind", 0.9, "You both think things through, then think again", "You both decide fast and move on", "You think before you leap, but you do leap"),
  debate: D("mind", 0.9, "You both love a good debate", "You both look for common ground over winning", "You both enjoy a friendly back-and-forth"),
  rabbit_holes: D("mind", 0.9, "You both fall down 2am rabbit holes", "You both stay focused on what matters to you", "You share the same healthy curiosity"),
  // Four-letter type (shown as letters, not as alignments)
  ei: D("type", 0.8), sn: D("type", 1.2), tf: D("type", 1), jp: D("type", 1),
  // Values
  family: D("values", 1.3, "Family comes first for both of you", "You both chart your own path", "You give family a similar place in life"),
  adventure: D("values", 1, "You both chase adventure", "You both value stability and roots", "You both like adventure in measured doses"),
  growth: D("values", 1, "You're both committed to growing as people", "You're both happy with who you are", "You approach self-improvement the same way"),
  community: D("values", 1, "Giving back matters to you both", "You both keep a close, small circle", "You both value community without overcommitting"),
  faith: D("values", 1.2, "", "", "", { sensitive: true }),
  money: D("values", 1.1, "You both believe money is for spending on life", "You're both savers at heart", "You both balance saving and treating yourselves"),
  honesty: D("values", 1, "You both want the brutal truth", "You both lead with kindness over bluntness", "You both mix honesty with tact"),
  tradition: D("values", 0.9, "Traditions mean a lot to you both", "You both make your own rules", "You keep the traditions that matter and skip the rest"),
  independence: D("values", 1, "You both need plenty of your own space", "You both love doing life side by side", "You both balance together time and me time"),
  health: D("values", 0.9, "You both put health first", "You both keep wellness low-key", "You take care of yourselves without obsessing"),
  status: D("values", 0.9, "You're both motivated by success you can see", "Status symbols don't impress either of you", "You both like nice things without chasing them"),
  causes: D("values", 0.9, "", "", "", { sensitive: true }),
  // Lifestyle
  social_energy: D("lifestyle", 1, "You both love a night out", "You'd both choose a night in", "You both mix nights out and nights in"),
  chronotype: D("lifestyle", 0.7, "You're both night owls", "You're both early risers", "Your daily rhythms line up"),
  spontaneity: D("lifestyle", 0.9, "You're both spontaneous", "You both like a plan", "You both plan loosely and leave room for surprises"),
  activity: D("lifestyle", 0.8, "You both live an active life", "You both prefer a slower pace", "You keep a similar pace"),
  tidiness: D("lifestyle", 0.9, "You both keep things spotless", "You're both fine with a lived-in mess", "You both keep things tidy enough"),
  travel: D("lifestyle", 0.8, "You both want to see the whole world", "You're both happiest close to home", "You both like a trip now and then"),
  phone: D("lifestyle", 0.6, "You're both always online", "You're both refreshingly offline", "You both use your phone without living on it"),
  drinks: D("lifestyle", 0.8, "Drinks are part of both your social lives", "Neither of you needs a drink to have fun", "You both enjoy a drink without it being the plan"),
  pets: D("lifestyle", 0.7, "You're both pet people", "You both like a pet-free home", "You both like pets without needing one"),
  food: D("lifestyle", 0.7, "You'll both try anything once", "You both know what you like and order it", "You're both open-minded eaters"),
  // Talk & conflict
  texting: D("communication", 0.8, "You'd both rather just call", "You're both texters", "You both text and call in equal measure"),
  conflict_now: D("communication", 1.1, "You both talk things out right away", "You both need space before a hard talk", "You both take a breath, then talk it out"),
  humor: D("communication", 1, "You're both loud and silly", "You both have a dry sense of humor", "You share the same sense of humor"),
  directness: D("communication", 1, "You both say what's on your mind", "You both choose your moments carefully", "You both speak up when it counts"),
  feelings: D("communication", 1, "Talking about feelings comes easy to you both", "You both show feelings more than you say them", "You both open up at a similar pace"),
  teasing: D("communication", 0.8, "You both flirt and bond through teasing", "You both keep it kind and straightforward", "You both enjoy a little playful teasing"),
  reply_speed: D("communication", 0.7, "You both reply instantly", "Neither of you minds a slow reply", "You both reply at a similar pace"),
  // Work & business
  career_drive: D("ambition", 1.2, "You're both driven by big career goals", "You both keep work in its place", "You both want success and balance"),
  risk: D("ambition", 1, "You both take bold bets", "You both play the long, steady game", "You weigh risk the same way"),
  work_pace: D("ambition", 1, "You both work fast and intense", "You both work at a steady, sustainable pace", "You work at a similar pace"),
  structure: D("ambition", 0.9, "You both do your best work with clear structure", "You both thrive in open-ended chaos", "You both like structure with room to move"),
  teamwork: D("ambition", 0.8, "You're both team players", "You both do your best work solo", "You both switch easily between solo and team"),
  mission: D("ambition", 0.9, "You're both in it for the mission", "You both work for the money and own it", "You both want meaningful work that pays"),
  feedback: D("ambition", 0.8, "You both want feedback straight, no sugar", "You both prefer feedback delivered gently", "You both like honest feedback with care"),
  always_on: D("ambition", 0.7, "You're both always on", "You both protect your time off", "You both check in without burning out"),
  lead: D("ambition", 1, "", "", "", { match: "complement", scoreIn: "professional" }),
  work_role: D("ambition", 1.2, "", "", "", { scoreIn: "professional" }),
  pro_goal: D("ambition", 1),
  // Relationship (romantic mode)
  commitment: D("relationship", 1.4, "You both want something serious", "You're both keeping it light", "You're both open to seeing where it goes"),
  kids: D("relationship", 1.4, "", "", "", { sensitive: true }),
  affection: D("relationship", 0.8, "You both show love openly", "You both show love in quieter ways", "You express affection in a similar way"),
  love: D("relationship", 1.1),
  security: D("relationship", 1.2, "", "", "", { sensitive: true, match: "secure" }),
  rel_pace: D("relationship", 1, "You both like to move fast when it feels right", "You both like a slow burn", "You both like things to unfold naturally"),
  // Friendship (friendship mode)
  friend_role: D("friendship", 0.8),
  hangout: D("friendship", 1, "You both want to hang out all the time", "You both like friendships with breathing room", "You want to see friends about as often as each other"),
  // Interests
  interests: D("interests", 1.2),
  // Cosmic (from birthday; only when neither person opted out of astrology)
  zodiac: D("cosmic", 1),
  astro: D("cosmic", 0),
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
  id: string, area: Area, dimension: string, prompt: string, low: string, high: string, stage: Stage,
  opts: Partial<Pick<LikertQuestion, "reverse" | "modeOnly">> = {},
): LikertQuestion => ({ kind: "likert", id, area, dimension, prompt, low, high, stage, core: stage === "quick" && !opts.modeOnly, reverse: opts.reverse, modeOnly: opts.modeOnly });

const C = (
  id: string, area: Area, dimension: string, prompt: string, options: [string, string][], stage: Stage, modeOnly?: Mode,
): ChoiceQuestion => ({ kind: "choice", id, area, dimension, prompt, options: options.map(([value, label]) => ({ value, label })), stage, core: stage === "quick" && !modeOnly, modeOnly });

const ME = ["Not me", "Very me"] as const;
const R = { reverse: true };

export const WORK_ROLES: [string, string][] = [
  ["visionary", "The visionary: big ideas, where we're going"],
  ["builder", "The builder: I make the thing"],
  ["seller", "The closer: selling, pitching, deals"],
  ["operator", "The operator: systems, money, keeping it running"],
  ["creative", "The creative: design, story, taste"],
  ["connector", "The connector: people, partners, culture"],
];
export const WORK_ROLE_SHORT: Record<string, string> = {
  visionary: "visionary", builder: "builder", seller: "closer", operator: "operator", creative: "creative", connector: "connector",
};

export const LOVE_WAYS: [string, string][] = [
  ["words", "Saying it: compliments, sweet texts"],
  ["time", "Quality time, phones down"],
  ["touch", "Physical affection"],
  ["gifts", "Thoughtful little gifts"],
  ["acts", "Doing things for them"],
];

export const FRIEND_ROLES: [string, string][] = [
  ["planner", "The planner"],
  ["listener", "The listener"],
  ["hype", "The hype person"],
  ["comedian", "The comedian"],
  ["adventurer", "The one with wild ideas"],
  ["host", "The host"],
];

export const QUESTIONS: Question[] = [
  // ---------- Your vibe: Big Five, 4 per trait (half reversed) ----------
  L("p1", "personality", "openness", "I'm always looking for new experiences.", ...ME, "quick"),
  L("p2", "personality", "openness", "I prefer familiar routines to trying new things.", ...ME, "quick", R),
  L("p3", "personality", "conscientiousness", "I finish what I start, on time.", ...ME, "quick"),
  L("p4", "personality", "conscientiousness", "My space is usually a bit chaotic.", ...ME, "quick", R),
  L("p5", "personality", "extraversion", "Being around people energizes me.", ...ME, "quick"),
  L("p6", "personality", "extraversion", "After a party, I need quiet time to recover.", ...ME, "quick", R),
  L("p7", "personality", "agreeableness", "I go out of my way to keep the peace.", ...ME, "quick"),
  L("p8", "personality", "agreeableness", "I'd rather be honest than polite.", ...ME, "quick", R),
  L("p9", "personality", "steadiness", "I stay calm when things go wrong.", ...ME, "quick"),
  L("p10", "personality", "steadiness", "Small setbacks can ruin my day.", ...ME, "quick", R),
  L("p11", "personality", "openness", "I love art, music or ideas that are a little weird.", ...ME, "deep"),
  L("p12", "personality", "openness", "I rarely daydream.", ...ME, "deep", R),
  L("p13", "personality", "conscientiousness", "I make lists and actually use them.", ...ME, "deep"),
  L("p14", "personality", "conscientiousness", "I leave things to the last minute.", ...ME, "deep", R),
  L("p15", "personality", "extraversion", "I'm usually the one who starts a conversation with a stranger.", ...ME, "deep"),
  L("p16", "personality", "extraversion", "I'd rather have one deep talk than mingle with ten people.", ...ME, "deep", R),
  L("p17", "personality", "agreeableness", "I forgive people pretty easily.", ...ME, "deep"),
  L("p18", "personality", "agreeableness", "I get competitive, even about small things.", ...ME, "deep", R),
  L("p19", "personality", "steadiness", "I don't worry much about what people think of me.", ...ME, "deep"),
  L("p20", "personality", "steadiness", "My mood can flip quickly.", ...ME, "deep", R),

  // ---------- How you think ----------
  L("m1", "mind", "head_heart", "Big decision. What wins?", "My heart", "My head", "quick"),
  L("m2", "mind", "big_picture", "You're more about…", "The details", "The big picture", "quick"),
  L("m3", "mind", "reflection", "After a conversation, I replay it in my head.", "Never", "Every time", "quick"),
  L("m4", "mind", "debate", "A friendly argument is…", "Exhausting", "My favorite sport", "quick"),
  L("m5", "mind", "rabbit_holes", "How often do you end up deep in a random topic at 2am?", "Rarely", "Constantly", "quick"),
  L("m6", "mind", "head_heart", "A friend vents to you. Your first instinct?", "Comfort them", "Fix the problem", "deep"),
  L("m7", "mind", "big_picture", "I'd rather plan the vision than the timeline.", ...ME, "deep"),
  L("m8", "mind", "reflection", "I need time to sit with big questions before I answer.", ...ME, "deep"),
  L("m9", "mind", "debate", "I'll argue the other side just to test an idea.", ...ME, "deep"),
  L("m10", "mind", "rabbit_holes", "I have a hobby nobody around me understands.", ...ME, "deep"),

  // ---------- Your four letters: E/I, S/N, T/F, J/P (high = E, N, T, J) ----------
  L("t1", "type", "ei", "I leave a party with more energy than I came with.", ...ME, "quick"),
  L("t2", "type", "ei", "I need lots of alone time to feel like myself.", ...ME, "quick", R),
  L("t3", "type", "ei", "I think out loud.", ...ME, "deep"),
  L("t4", "type", "ei", "I'd take a few close friends over a big crew.", ...ME, "deep", R),
  L("t5", "type", "sn", "I'm more interested in what could be than what is.", ...ME, "quick"),
  L("t6", "type", "sn", "I like clear, practical, step-by-step instructions.", ...ME, "quick", R),
  L("t7", "type", "sn", "I trust hunches and patterns more than hard facts.", ...ME, "deep"),
  L("t8", "type", "sn", "I notice small details other people miss.", ...ME, "deep", R),
  L("t9", "type", "tf", "When deciding, what's fair matters more than how people feel.", ...ME, "quick"),
  L("t10", "type", "tf", "I decide based on how it'll affect the people involved.", ...ME, "quick", R),
  L("t11", "type", "tf", "I can give tough feedback without losing sleep.", ...ME, "deep"),
  L("t12", "type", "tf", "I'd rather be kind than right.", ...ME, "deep", R),
  L("t13", "type", "jp", "I like things decided and settled.", ...ME, "quick"),
  L("t14", "type", "jp", "I keep my options open as long as I can.", ...ME, "quick", R),
  L("t15", "type", "jp", "I feel calmer with a schedule.", ...ME, "deep"),
  L("t16", "type", "jp", "Deadlines are more like suggestions.", ...ME, "deep", R),

  // ---------- What matters ----------
  L("v1", "values", "family", "How central is family to your life?", "Not central", "Everything", "quick"),
  L("v2", "values", "adventure", "Adventure or stability?", "Stability", "Adventure", "quick"),
  L("v3", "values", "growth", "How much do you invest in personal growth?", "Very little", "Constantly", "quick"),
  L("v4", "values", "community", "How important is giving back to your community?", "Not very", "Essential", "quick"),
  L("v5", "values", "faith", "How important is faith or spirituality to you?", "Not at all", "Very", "quick"),
  L("v6", "values", "money", "Surprise $1,000. You…", "Save it", "Spend it", "quick"),
  L("v7", "values", "honesty", "Kind white lie or brutal honesty?", "White lie", "Brutal honesty", "deep"),
  L("v8", "values", "tradition", "How much do traditions and rituals matter to you?", "Not much", "A lot", "deep"),
  L("v9", "values", "independence", "How much independence do you need in close relationships?", "Very little", "A lot", "deep"),
  L("v10", "values", "health", "How much do you prioritize health and wellness?", "Not much", "Top priority", "deep"),
  L("v11", "values", "status", "How much do success and status symbols matter to you?", "Not at all", "A lot", "deep"),
  L("v12", "values", "causes", "How much do you care about politics and social causes?", "Not much", "Deeply", "deep"),

  // ---------- Day to day ----------
  L("l1", "lifestyle", "social_energy", "Friday night: in or out?", "In, always", "Out, always", "quick"),
  L("l2", "lifestyle", "chronotype", "Early bird or night owl?", "Early bird", "Night owl", "quick"),
  L("l3", "lifestyle", "spontaneity", "Plans or spontaneity?", "Plans", "Spontaneity", "quick"),
  L("l4", "lifestyle", "activity", "How active is your typical week?", "Very chill", "Always moving", "quick"),
  L("l5", "lifestyle", "tidiness", "Your place right now is…", "Lived-in chaos", "Spotless", "quick"),
  L("l6", "lifestyle", "travel", "How often do you want to travel?", "Rarely", "Constantly", "deep"),
  L("l7", "lifestyle", "phone", "How glued to your phone are you?", "Barely", "Always", "deep"),
  L("l8", "lifestyle", "drinks", "Going out for drinks is…", "Not my thing", "A big part of my social life", "deep"),
  L("l9", "lifestyle", "pets", "Pets at home?", "No thanks", "Must have", "deep"),
  L("l10", "lifestyle", "food", "How adventurous an eater are you?", "Same order every time", "I'll try anything", "deep"),

  // ---------- Talk & conflict ----------
  L("c1", "communication", "texting", "Texter or caller?", "Text me", "Call me", "quick"),
  L("c2", "communication", "conflict_now", "When there's tension, you…", "Need space first", "Talk it out now", "quick"),
  L("c3", "communication", "humor", "Your humor is more…", "Dry and subtle", "Loud and silly", "quick"),
  L("c4", "communication", "directness", "If something bugs me, I say so right away.", ...ME, "deep"),
  L("c5", "communication", "feelings", "Talking about my feelings comes naturally.", ...ME, "deep"),
  L("c6", "communication", "conflict_now", "I can't go to sleep on an argument.", ...ME, "deep"),
  L("c7", "communication", "teasing", "Playful teasing is how I show I like someone.", ...ME, "deep"),
  L("c8", "communication", "reply_speed", "How fast do you usually reply to messages?", "Hours or days", "Instantly", "deep"),

  // ---------- Work & business ----------
  L("a1", "ambition", "career_drive", "How driven are you by career goals?", "Work to live", "Live to build", "quick"),
  L("a2", "ambition", "risk", "When it comes to big decisions, you…", "Play it safe", "Take the leap", "quick"),
  C("w1", "ambition", "work_role", "On a team, you're naturally…", WORK_ROLES, "quick"),
  L("w2", "ambition", "work_pace", "Your ideal work pace?", "Slow and steady", "Fast and intense", "deep"),
  L("w3", "ambition", "structure", "I do my best work with clear structure.", ...ME, "deep"),
  L("w4", "ambition", "lead", "In a group project, I end up running things.", ...ME, "deep"),
  L("w5", "ambition", "teamwork", "Solo or team?", "Solo", "Team", "deep"),
  L("w6", "ambition", "mission", "Money or mission?", "Money", "Mission", "deep"),
  L("w7", "ambition", "feedback", "I like feedback straight, no sugarcoating.", ...ME, "deep"),
  L("w8", "ambition", "always_on", "Checking work messages on vacation?", "Never", "Always", "deep"),
  C("pro1", "ambition", "pro_goal", "Professionally, you're mostly looking for…", [
    ["cofounder", "A co-founder"], ["mentor", "A mentor"], ["mentee", "Someone to mentor"], ["hiring", "People to hire"],
    ["job", "My next role"], ["clients", "Clients"], ["network", "Just networking"],
  ], "quick", "professional"),

  // ---------- Into & stars ----------
  {
    kind: "multi", id: "i1", area: "interests", dimension: "interests",
    prompt: "Pick up to 10 things you're into.", options: [...INTEREST_OPTIONS], max: 10, stage: "quick", core: true,
  },
  C("z1", "cosmic", "astro", "Should the stars get a say?", [
    ["love", "Yes, I live by my chart"], ["fun", "Sure, for fun"], ["off", "Leave astrology out of it"],
  ], "quick"),

  // ---------- Love life (romantic mode) ----------
  L("r1", "relationship", "commitment", "What are you looking for?", "Something casual", "Something serious", "quick", { modeOnly: "romantic" }),
  C("r3", "relationship", "kids", "Do you want kids someday?", [["yes", "Yes"], ["open", "Open to it"], ["no", "No"], ["have", "I have kids"]], "quick", "romantic"),
  L("r2", "relationship", "affection", "How do you show affection?", "Quietly", "Openly", "deep", { modeOnly: "romantic" }),
  C("r4", "relationship", "love", "You mostly show love by…", LOVE_WAYS, "deep", "romantic"),
  C("r5", "relationship", "love", "You feel most loved through…", LOVE_WAYS, "deep", "romantic"),
  L("r6", "relationship", "security", "I trust easily in relationships.", ...ME, "deep", { modeOnly: "romantic" }),
  L("r7", "relationship", "security", "I worry a partner will lose interest in me.", ...ME, "deep", { modeOnly: "romantic", reverse: true }),
  L("r8", "relationship", "security", "I'm comfortable leaning on a partner.", ...ME, "deep", { modeOnly: "romantic" }),
  L("r9", "relationship", "rel_pace", "How fast do you like things to move?", "Slow burn", "Full speed", "deep", { modeOnly: "romantic" }),

  // ---------- Friend mode (friendship mode) ----------
  C("f1", "friendship", "friend_role", "In your friend group, you're…", FRIEND_ROLES, "quick", "friendship"),
  L("f2", "friendship", "hangout", "How often do you want to see close friends?", "Once in a while", "All the time", "deep", { modeOnly: "friendship" }),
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

// ---------- quiz plan ----------

export type PlanStep =
  | { kind: "chapter"; area: Area; stage: Stage; count: number }
  | { kind: "q"; q: Question }
  | { kind: "modes" }
  | { kind: "romantic" }
  | { kind: "checkpoint" };

/** The chapter a question is asked in. The astrology question sits with interests. */
export function chapterOf(q: Question): Area {
  return q.area === "cosmic" ? "interests" : q.area;
}

export function applies(q: Question, modes: Mode[]): boolean {
  return !q.modeOnly || modes.includes(q.modeOnly);
}

/**
 * The order the quiz is asked in, for a given set of modes. Shared by the app and the demo.
 * Quick chapters, then modes (and romantic preferences), then the quick mode questions,
 * then a checkpoint where the card goes live, then the deep dive.
 */
export function quizPlan(modes: Mode[]): PlanStep[] {
  const steps: PlanStep[] = [];
  const chapterRun = (stage: Stage, filter: (q: Question) => boolean) => {
    for (const ch of CHAPTERS) {
      const qs = QUESTIONS.filter((q) => chapterOf(q) === ch.area && q.stage === stage && filter(q));
      if (!qs.length) continue;
      steps.push({ kind: "chapter", area: ch.area, stage, count: qs.length });
      qs.forEach((q) => steps.push({ kind: "q", q }));
    }
  };
  chapterRun("quick", (q) => !q.modeOnly);
  steps.push({ kind: "modes" });
  if (modes.includes("romantic")) steps.push({ kind: "romantic" });
  chapterRun("quick", (q) => !!q.modeOnly && applies(q, modes));
  steps.push({ kind: "checkpoint" });
  chapterRun("deep", (q) => applies(q, modes));
  return steps;
}

/** How many questions apply to someone with these modes, and how many of those are answered. */
export function quizProgress(answers: Record<string, unknown>, modes: Mode[]): { answered: number; total: number } {
  const qs = QUESTIONS.filter((q) => applies(q, modes));
  const answered = qs.filter((q) => {
    const v = answers[q.id];
    return Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && v !== "";
  }).length;
  return { answered, total: qs.length };
}
