export type PhraseGuide = {
  slug: string;
  phrase: string;
  /** The wording people search for, used in titles and headings. Defaults to the first variant of `phrase`. */
  label?: string;
  /** Plain-English meaning, shown first because most visitors search the phrase itself. */
  meaning: string;
  /** Lowercase phrases from the analyzer that should link to this page. */
  matches: string[];
  why: string;
  swaps: string[];
  before: string;
  after: string;
};

export const phraseGuides: PhraseGuide[] = [
  {
    slug: "delve",
    phrase: "delve",
    label: "delve into",
    meaning: "to look at something closely or in detail",
    matches: ["delve"],
    why: "Almost nobody says \"delve\" out loud. ChatGPT reaches for it constantly, especially in openings like \"let's delve into\", and readers have noticed. One \"delve\" in an email is now enough to make people squint.",
    swaps: ["look at", "dig into", "get into", "go through", "cover"],
    before: "In this report, we will delve into the key drivers of customer churn.",
    after: "This report looks at why customers leave.",
  },
  {
    slug: "tapestry",
    phrase: "tapestry / rich tapestry",
    label: "rich tapestry",
    meaning: "a varied mix of things woven together",
    matches: ["tapestry", "rich tapestry"],
    why: "\"A rich tapestry of cultures\" sounds like a travel brochure from 1995. AI models love the metaphor because it fits any topic, which is exactly why it says nothing.",
    swaps: ["mix", "range", "a lot of different", "or just name the things"],
    before: "The city offers a rich tapestry of food, music, and history.",
    after: "The city has great street food, live jazz most nights, and a 400-year-old old town.",
  },
  {
    slug: "testament-to",
    phrase: "a testament to",
    meaning: "proof of, or a sign of, something",
    matches: ["testament to"],
    why: "\"Is a testament to\" turns a plain fact into a speech. AI uses it to sound appreciative, but it usually adds nothing the sentence didn't already say.",
    swaps: ["shows", "proves", "is why", "says a lot about"],
    before: "The project's success is a testament to the team's hard work.",
    after: "The project worked because the team put in the hours.",
  },
  {
    slug: "it-is-worth-noting",
    phrase: "it is worth noting",
    meaning: "\"here is something you should know\", said before a side point",
    matches: ["it is worth noting"],
    why: "If it's worth noting, just note it. This phrase is a throat-clear that AI drops before almost every second point. Delete it and the sentence is almost always better.",
    swaps: ["(delete it)", "note that", "also", "one thing to know:"],
    before: "It is worth noting that the deadline has moved to Friday.",
    after: "The deadline moved to Friday.",
  },
  {
    slug: "it-is-important-to-note",
    phrase: "it is important to note",
    label: "it is important to note that",
    meaning: "\"pay attention to this next point\", usually before a caveat",
    matches: ["it is important to note"],
    why: "Same problem as \"it is worth noting\", with extra weight. AI uses it to flag caveats, and it reads like a disclaimer written by a lawyer.",
    swaps: ["(delete it)", "keep in mind", "but", "the catch is"],
    before: "It is important to note that results may vary between users.",
    after: "Results vary from person to person.",
  },
  {
    slug: "in-todays-world",
    phrase: "in today's world / in today's fast-paced world",
    label: "in today's world",
    meaning: "nowadays, at the present time",
    matches: ["in today's world"],
    why: "The classic AI opening. It was already a cliché in school essays, and now it's the first thing people look for when they suspect ChatGPT. Start with your actual point instead.",
    swaps: ["now", "these days", "(start with the point)"],
    before: "In today's fast-paced world, time management is more important than ever.",
    after: "Most of us have more to do than hours to do it in.",
  },
  {
    slug: "ever-changing-world",
    phrase: "ever-changing world / landscape",
    label: "ever-changing world",
    meaning: "a world or field that keeps changing",
    matches: ["ever-changing world"],
    why: "Everything is always changing, so saying so is filler. AI adds \"ever-changing\" to make a sentence feel urgent without giving any detail.",
    swaps: ["(say what changed)", "fast-moving", "new"],
    before: "Businesses must adapt to an ever-changing digital landscape.",
    after: "Businesses that ignored mobile in 2012 learned this the hard way.",
  },
  {
    slug: "navigate-the-complexities",
    phrase: "navigate the complexities",
    meaning: "to deal with something complicated",
    matches: ["navigate the complexities"],
    why: "People don't navigate complexities. They deal with problems, figure things out, or get through something. This phrase is pure AI corporate-speak.",
    swaps: ["deal with", "figure out", "work through", "handle"],
    before: "Our guide helps you navigate the complexities of the visa process.",
    after: "Our guide walks you through the visa process step by step.",
  },
  {
    slug: "plays-a-crucial-role",
    phrase: "plays a crucial role",
    meaning: "is very important to, or has a big effect on",
    matches: ["plays a crucial role"],
    why: "\"Plays a crucial / vital / pivotal role in\" is how AI says \"matters\" without saying how. Readers want the how.",
    swaps: ["matters because", "drives", "decides", "is key to"],
    before: "Sleep plays a crucial role in overall health.",
    after: "Skip sleep for a week and your memory, mood, and immune system all take a hit.",
  },
  {
    slug: "pivotal",
    phrase: "pivotal",
    meaning: "very important, a turning point",
    matches: ["pivotal"],
    why: "Real people say \"big\" or \"turning point\". \"Pivotal\" shows up in AI text far more than in normal writing, often several times in one piece.",
    swaps: ["key", "big", "a turning point", "important"],
    before: "This was a pivotal moment in the company's history.",
    after: "This was when the company almost went under, and didn't.",
  },
  {
    slug: "seamlessly",
    phrase: "seamlessly",
    meaning: "smoothly, without problems or extra effort",
    matches: ["seamlessly"],
    why: "Marketing copy and AI both love \"seamlessly integrates\". It promises a feeling instead of a fact. Say what actually happens.",
    swaps: ["easily", "without extra setup", "automatically", "(describe the steps)"],
    before: "The app seamlessly integrates with your existing workflow.",
    after: "The app works inside Gmail, so there's nothing new to open.",
  },
  {
    slug: "leverage",
    phrase: "leverage",
    meaning: "to use something to get an advantage",
    matches: ["leverage"],
    why: "As a verb, \"leverage\" is office jargon that AI uses for everything. Nine times out of ten, \"use\" is the honest word.",
    swaps: ["use", "build on", "take advantage of"],
    before: "We will leverage our existing network to reach new customers.",
    after: "We'll use the contacts we already have to find new customers.",
  },
  {
    slug: "utilize",
    phrase: "utilize",
    meaning: "to use",
    matches: ["utilize"],
    why: "\"Utilize\" is \"use\" in a suit. It makes writing longer and stiffer, and it's a common AI tell in emails and reports.",
    swaps: ["use"],
    before: "Students can utilize the library resources at any time.",
    after: "Students can use the library any time.",
  },
  {
    slug: "robust",
    phrase: "robust",
    meaning: "strong, reliable, or thorough",
    matches: ["robust"],
    why: "AI calls everything robust: frameworks, strategies, discussions. It's vague praise. Say what makes the thing strong.",
    swaps: ["solid", "reliable", "thorough", "(say what it survives)"],
    before: "We built a robust system for handling customer feedback.",
    after: "Every piece of customer feedback now gets a reply within two days.",
  },
  {
    slug: "comprehensive",
    phrase: "comprehensive",
    meaning: "complete, covering everything",
    matches: ["comprehensive"],
    why: "\"A comprehensive guide / overview / approach\" is AI's favourite way to promise completeness. It rarely is. Readers trust specific scope more.",
    swaps: ["full", "complete", "detailed", "(say what it covers)"],
    before: "Here is a comprehensive overview of the application process.",
    after: "Here's every step of the application, from forms to interview.",
  },
  {
    slug: "myriad",
    phrase: "myriad",
    meaning: "a very large number of",
    matches: ["myriad"],
    why: "\"A myriad of options\" sounds learned but reads as AI padding. Give a number, or a couple of examples.",
    swaps: ["many", "lots of", "dozens of", "(give a number)"],
    before: "There are a myriad of ways to improve your writing.",
    after: "There are plenty of ways to improve your writing. Here are three.",
  },
  {
    slug: "embark-on",
    phrase: "embark on",
    meaning: "to start something new, often big",
    matches: ["embark on"],
    why: "Unless you're boarding a ship, you're probably starting something. \"Embark on a journey\" is one of the most recognisable AI phrases there is.",
    swaps: ["start", "begin", "set out to", "take on"],
    before: "As you embark on your college journey, remember to stay organized.",
    after: "When you start college, get a calendar and actually use it.",
  },
  {
    slug: "at-its-core",
    phrase: "at its core",
    meaning: "basically, at the most essential level",
    matches: ["at its core"],
    why: "AI uses \"at its core\" to sound like it's getting to the heart of things. It usually comes right before a sentence that could stand on its own.",
    swaps: ["basically", "really", "(delete it)"],
    before: "At its core, marketing is about understanding people.",
    after: "Marketing is mostly about understanding people.",
  },
  {
    slug: "underscores",
    phrase: "underscores",
    meaning: "shows clearly, or emphasizes",
    matches: ["underscores"],
    why: "\"This underscores the importance of\" is a sentence AI writes on autopilot. People say \"shows\" or skip straight to the point.",
    swaps: ["shows", "makes clear", "is a reminder that"],
    before: "This incident underscores the importance of regular backups.",
    after: "This is why you back up your files.",
  },
  {
    slug: "in-the-realm-of",
    phrase: "in the realm of",
    meaning: "in the field or area of",
    matches: ["in the realm of"],
    why: "\"In the realm of\" belongs in fantasy novels. In normal writing it's a wordy way to say \"in\".",
    swaps: ["in", "when it comes to", "for"],
    before: "In the realm of personal finance, budgeting is essential.",
    after: "In personal finance, budgeting comes first.",
  },
  {
    slug: "landscape-of",
    phrase: "the landscape of",
    meaning: "the overall state or situation of a field",
    matches: ["landscape of"],
    why: "\"The evolving landscape of\" is how AI introduces any industry. It's a vague, zoomed-out phrase that delays the actual point.",
    swaps: ["(name the field)", "the state of", "the world of"],
    before: "The landscape of remote work has changed dramatically.",
    after: "Remote work went from a perk to the default in about a year.",
  },
  {
    slug: "furthermore",
    phrase: "furthermore",
    meaning: "in addition, also",
    matches: ["furthermore"],
    why: "One \"furthermore\" is fine. AI stacks furthermore, moreover, and additionally in back-to-back paragraphs, which makes text read like a checklist.",
    swaps: ["also", "and", "plus", "(start a new sentence)"],
    before: "Furthermore, the new policy reduces costs.",
    after: "It also costs less.",
  },
  {
    slug: "moreover",
    phrase: "moreover",
    meaning: "also, besides that",
    matches: ["moreover"],
    why: "\"Moreover\" is rare in everyday English but common in AI essays. It makes casual writing sound like a term paper.",
    swaps: ["also", "on top of that", "and"],
    before: "Moreover, the course is available online.",
    after: "And you can take the course online.",
  },
  {
    slug: "additionally",
    phrase: "additionally",
    meaning: "also, as well",
    matches: ["additionally"],
    why: "Starting sentence after sentence with \"Additionally\" is a strong AI signal. Most of the time you can just drop it.",
    swaps: ["also", "(delete it)", "another thing:"],
    before: "Additionally, participants will receive a certificate.",
    after: "Everyone who finishes gets a certificate.",
  },
  {
    slug: "in-conclusion",
    phrase: "in conclusion / in summary",
    meaning: "to finish, or to sum up",
    matches: ["in conclusion", "in summary"],
    why: "AI ends almost everything with \"In conclusion\" or \"In summary\", then repeats what it just said. Outside school essays, people just end.",
    swaps: ["(delete it)", "so", "bottom line:"],
    before: "In conclusion, regular exercise offers many benefits for both body and mind.",
    after: "So: walk more. Your back and your brain will both thank you.",
  },
  {
    slug: "it-goes-without-saying",
    phrase: "it goes without saying",
    meaning: "this is obvious",
    matches: ["it goes without saying"],
    why: "If it goes without saying, don't say it. AI uses the phrase to sound conversational, and it comes off as filler.",
    swaps: ["(delete it)", "of course", "obviously"],
    before: "It goes without saying that safety is our top priority.",
    after: "Safety comes first.",
  },
  {
    slug: "dive-into",
    phrase: "dive into / deep dive",
    label: "dive deep into",
    meaning: "to look at something in detail",
    matches: ["dive into"],
    why: "\"Let's dive into\" is the cousin of \"delve\". It's everywhere in AI blog posts and YouTube scripts, usually right after an intro that could be cut.",
    swaps: ["look at", "start with", "(just start)"],
    before: "Let's dive into the top five tips for better sleep.",
    after: "Five things that actually helped me sleep better:",
  },
  {
    slug: "i-hope-this-helps",
    phrase: "I hope this helps / happy to help",
    meaning: "a polite sign-off offering help",
    matches: ["i hope this helps", "happy to help"],
    why: "These are chatbot sign-offs. When they end an email or post, readers can tell it was pasted straight from ChatGPT.",
    swaps: ["Let me know if you have questions", "Talk soon", "(end with your last real point)"],
    before: "I hope this helps! Let me know if you need anything else.",
    after: "Shout if anything's unclear.",
  },
  {
    slug: "as-an-ai-language-model",
    phrase: "as an AI / as a language model",
    label: "as an AI language model",
    meaning: "\"I am a chatbot\", the disclaimer AI tools add before an answer",
    matches: ["as an ai", "as a language model"],
    why: "The most obvious giveaway of all: text that was copied from a chatbot without being read. Always search for it before you send anything.",
    swaps: ["(delete the whole sentence)"],
    before: "As an AI language model, I don't have personal opinions, but here are some options.",
    after: "Here are some options.",
  },
  {
    slug: "ensure-that",
    phrase: "ensure that",
    meaning: "to make sure that",
    matches: ["ensure that"],
    why: "\"Ensure that\" is stiff on its own, and AI uses it in nearly every instruction. \"Make sure\" sounds like a person.",
    swaps: ["make sure", "check that"],
    before: "Please ensure that all forms are submitted by Monday.",
    after: "Please send all forms by Monday.",
  },
];

export function phraseLabel(guide: PhraseGuide): string {
  return guide.label ?? guide.phrase.split(" / ")[0];
}

export function realSwaps(guide: PhraseGuide): string[] {
  return guide.swaps.filter((s) => !s.startsWith("("));
}

export function getPhraseGuide(slug: string): PhraseGuide | undefined {
  return phraseGuides.find((p) => p.slug === slug);
}

export function guideForHit(hit: string): PhraseGuide | undefined {
  const needle = hit.toLowerCase();
  return phraseGuides.find((p) => p.matches.includes(needle));
}

export function relatedPhrases(slug: string, count = 6): PhraseGuide[] {
  const i = phraseGuides.findIndex((p) => p.slug === slug);
  if (i < 0) return phraseGuides.slice(0, count);
  const out: PhraseGuide[] = [];
  for (let k = 1; out.length < count && k < phraseGuides.length; k++) {
    out.push(phraseGuides[(i + k) % phraseGuides.length]);
  }
  return out;
}
