// Dependency-free intent router for the Ask Likith assistant.
// normalize -> expand synonyms -> token-overlap + Dice-bigram fuzzy -> argmax
// with a ~0.35 threshold -> fallback. Pure and unit-testable.

const THRESHOLD = 0.35;

// Conversational filler that carries no routing signal; dropped so the score
// reflects the meaningful terms (e.g. "how can I contact you" -> ["contact"]).
const STOPWORDS = new Set([
  "the", "a", "an", "of", "to", "in", "on", "for", "and", "or", "is", "are",
  "am", "be", "do", "does", "did", "can", "could", "would", "should", "i",
  "me", "my", "your", "yours", "his", "her", "their", "our", "us", "it",
  "this", "that", "these", "those", "with", "at", "by", "from", "as", "so",
  "if", "tell", "show", "give", "explain", "please", "just", "some", "any",
  "what", "whats", "how", "when", "which", "got", "have", "has", "had",
]);

const normalize = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9.\s-]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOPWORDS.has(w));

// Dice coefficient over character bigrams — fuzzy token similarity (typos/plurals).
const bigrams = (w) => {
  const out = [];
  for (let i = 0; i < w.length - 1; i += 1) out.push(w.slice(i, i + 2));
  return out;
};
const dice = (a, b) => {
  if (a === b) return 1;
  if (a.length < 2 || b.length < 2) return 0;
  const ba = bigrams(a);
  const bb = bigrams(b);
  const counts = new Map();
  ba.forEach((g) => counts.set(g, (counts.get(g) || 0) + 1));
  let hits = 0;
  bb.forEach((g) => {
    const c = counts.get(g) || 0;
    if (c > 0) {
      hits += 1;
      counts.set(g, c - 1);
    }
  });
  return (2 * hits) / (ba.length + bb.length);
};

/**
 * @returns {{ intent: object|null, score: number, matchedKeywords: string[] }}
 */
export function matchIntent(input, intents, synonyms = {}) {
  const tokens = normalize(input);
  if (!tokens.length) return { intent: null, score: 0, matchedKeywords: [] };

  // Expand each token with any synonym-group members it belongs to.
  const expanded = new Set(tokens);
  tokens.forEach((t) => {
    Object.entries(synonyms).forEach(([key, group]) => {
      if (key === t || group.includes(t)) {
        expanded.add(key);
        group.forEach((g) => expanded.add(g));
      }
    });
  });
  const terms = [...expanded];

  let best = null;
  let bestScore = 0;
  let bestKeywords = [];

  intents.forEach((intent) => {
    const matched = [];
    let raw = 0;
    intent.keywords.forEach((kw) => {
      // Exact term hit, else best fuzzy match across the user's terms.
      if (expanded.has(kw)) {
        raw += 1;
        matched.push(kw);
        return;
      }
      const fuzzy = terms.reduce((m, t) => Math.max(m, dice(t, kw)), 0);
      if (fuzzy >= 0.6) {
        raw += fuzzy;
        matched.push(kw);
      }
    });
    // Normalise by query length so short, on-target queries still score well.
    const score = raw / Math.max(terms.length, 2);
    const better =
      score > bestScore ||
      (score === bestScore && best && (intent.priority || 0) > (best.priority || 0));
    if (better) {
      best = intent;
      bestScore = score;
      bestKeywords = matched;
    }
  });

  if (!best || bestScore < THRESHOLD) {
    return { intent: null, score: bestScore, matchedKeywords: [] };
  }
  return { intent: best, score: bestScore, matchedKeywords: bestKeywords };
}
