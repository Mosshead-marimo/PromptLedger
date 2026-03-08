export const INTENT_RULES = [
  { name: "summarization", pattern: /\b(summarize|summary|tl;dr)\b/i, ratio: 0.45 },
  { name: "analysis", pattern: /\b(analyze|analysis|evaluate)\b/i, ratio: 0.7 },
  { name: "generation", pattern: /\b(write|generate|draft|create)\b/i, ratio: 0.9 },
  { name: "code", pattern: /\b(code|function|bug|debug|refactor)\b/i, ratio: 0.8 }
];
