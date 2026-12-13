// Mirrors extensions/ai-text-hint/analyze.js. Keep the phrase lists and scoring
// in sync so the site and the extension give the same score for the same text.

export const PHRASES_EN = [
  "it is important to note",
  "in conclusion",
  "in summary",
  "furthermore",
  "moreover",
  "additionally",
  "delve",
  "dive into",
  "comprehensive",
  "robust",
  "leverage",
  "utilize",
  "ensure that",
  "as an ai",
  "as a language model",
  "i hope this helps",
  "happy to help",
  "navigate the complexities",
  "tapestry",
  "landscape of",
  "testament to",
  "it is worth noting",
  "plays a crucial role",
  "in today's world",
  "ever-changing world",
  "rich tapestry",
  "it goes without saying",
  "myriad",
  "embark on",
  "at its core",
  "underscores",
  "pivotal",
  "seamlessly",
  "in the realm of",
];

export const PHRASES_ZH = [
  "综上所述",
  "值得一提的是",
  "不仅如此",
  "在当今",
  "随着科技的发展",
  "首先",
  "其次",
  "最后",
  "总之",
  "希望本文",
  "为您提供",
  "深入探讨",
  "不可或缺的",
  "显而易见",
  "人工智能",
];

const TRANSITION_RE =
  /\b(firstly|secondly|thirdly|furthermore|moreover|in addition|in conclusion|lastly|on the other hand)\b|^[一二三四五六七八九十][、．.]/gim;

export type Report =
  | { short: true; score: null }
  | {
      short: false;
      score: number;
      band: string;
      words: number;
      sentenceCount: number;
      avgLen: number;
      burstiness: number;
      hitPhrases: string[];
      transitionHits: string[];
      rhythmTip: string;
      runHint: string | null;
    };

function countWords(text: string): number {
  const latin = text.match(/[a-zA-Z]+(?:'[a-z]+)?/g) || [];
  const cjk = text.match(/[\u4e00-\u9fff]/g) || [];
  return latin.length + Math.round(cjk.length / 1.6);
}

export function contentEnough(text: string): boolean {
  const t = String(text || "").replace(/\s+/g, " ").trim();
  if (t.length >= 80) return true;
  const cjk = t.match(/[\u4e00-\u9fff]/g);
  if (cjk && cjk.length >= 35) return true;
  const latin = t.match(/[a-zA-Z]{3,}/g);
  if (latin && latin.join("").length >= 45) return true;
  return false;
}

function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?。！？])\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3);
}

function findPhraseHits(text: string, phrases: string[]): string[] {
  const lower = text.toLowerCase();
  const hits: string[] = [];
  for (const p of phrases) {
    if (lower.includes(p.toLowerCase())) hits.push(p);
  }
  return [...new Set(hits)];
}

function findTransitionHits(text: string): string[] {
  const hits: string[] = [];
  const re = new RegExp(TRANSITION_RE.source, TRANSITION_RE.flags);
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    hits.push(m[0].trim());
  }
  return [...new Set(hits)];
}

function rhythmRunHint(lengths: number[]): string | null {
  if (lengths.length < 3) return null;
  let best = 0;
  let runStart = 0;
  let i = 0;
  while (i < lengths.length) {
    let j = i;
    const base = lengths[i];
    while (j < lengths.length && Math.abs(lengths[j] - base) <= 2) j++;
    const run = j - i;
    if (run >= 3 && run > best) {
      best = run;
      runStart = i + 1;
    }
    i = j > i ? j : i + 1;
  }
  if (best >= 3) {
    return `Sentences ${runStart}–${runStart + best - 1} are all about the same length, which reads as robotic. Merge two of them or split one.`;
  }
  return null;
}

export function analyzeText(text: string): Report {
  if (!contentEnough(text)) return { short: true, score: null };

  const allPhrases = [...PHRASES_EN, ...PHRASES_ZH];
  const hitPhrases = findPhraseHits(text, allPhrases);
  const transitionHits = findTransitionHits(text);
  const sents = sentences(text);
  const words = countWords(text);
  const lengths = sents.map((s) => Math.max(1, countWords(s)));
  const avgLen =
    lengths.length > 0 ? lengths.reduce((a, b) => a + b, 0) / lengths.length : countWords(text);
  let variance = 0;
  if (lengths.length > 1) {
    variance = lengths.reduce((sum, len) => sum + (len - avgLen) ** 2, 0) / lengths.length;
  }
  const burstiness = Math.sqrt(variance);
  const phraseScore = Math.min(45, hitPhrases.length * 7);
  const uniformity = avgLen > 8 && burstiness < 5 ? 28 : avgLen > 6 && burstiness < 8 ? 14 : 0;
  const listy = (text.match(/^\s*[-*•]\s/gm) || []).length >= 4 ? 10 : 0;
  const transitionScore = Math.min(15, transitionHits.length * 5);
  const score = Math.min(92, Math.round(phraseScore + uniformity + listy + transitionScore));
  const band =
    score >= 55
      ? "Heavy AI-style signals"
      : score >= 25
        ? "Some AI-style signals"
        : "Light AI-style signals";

  let rhythmTip: string;
  if (burstiness < 4 && avgLen > 6) {
    rhythmTip =
      "Your sentences are very even in length. Mix in a few short ones and one long one before you send it.";
  } else if (burstiness >= 7) {
    rhythmTip = "Good mix of short and long sentences. That usually reads as human.";
  } else {
    rhythmTip = "Sentence length varies a bit. A couple of shorter sentences would help.";
  }
  const runHint = burstiness < 5 ? rhythmRunHint(lengths) : null;

  return {
    short: false,
    score,
    band,
    words,
    sentenceCount: Math.max(sents.length, 1),
    avgLen,
    burstiness,
    hitPhrases,
    transitionHits,
    rhythmTip,
    runHint,
  };
}
