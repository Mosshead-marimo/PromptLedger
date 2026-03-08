import { estimateTokens } from "../tokenizer/index.js";
import { FILLER_PHRASES, PHRASE_REWRITES, REDUNDANT_PATTERNS } from "./rules.js";

function normalizeWhitespace(text) {
  return text.replace(/\s+/g, " ").trim();
}

function cleanupPunctuation(text) {
  return text
    .replace(/\s+([,.;!?])/g, "$1")
    .replace(/([,.;!?])(?=[^\s])/g, "$1 ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function removePatterns(text, patterns) {
  let output = text;
  patterns.forEach((pattern) => {
    output = output.replace(pattern, " ");
  });
  return output;
}

function applyPhraseRewrites(text, rewrites) {
  let output = text;
  rewrites.forEach(({ pattern, replacement }) => {
    output = output.replace(pattern, replacement);
  });
  return output;
}

function normalizeStretchedWords(text) {
  return text.replace(/([a-zA-Z])\1{2,}/g, "$1$1");
}

function dedupeInstructions(text) {
  const fragments = text
    .split(/(?<=[.!?])\s+/)
    .map((item) => item.trim())
    .filter(Boolean);

  const seen = new Set();
  const deduped = [];

  fragments.forEach((fragment) => {
    const key = fragment.toLowerCase().replace(/[^\w\s]/g, "").trim();
    if (!key || seen.has(key)) {
      return;
    }
    seen.add(key);
    deduped.push(fragment);
  });

  if (!deduped.length) {
    return text;
  }
  return deduped.join(" ");
}

function attemptOptimize(prompt) {
  let candidate = prompt;
  candidate = removePatterns(candidate, FILLER_PHRASES);
  candidate = removePatterns(candidate, REDUNDANT_PATTERNS);
  candidate = applyPhraseRewrites(candidate, PHRASE_REWRITES);
  candidate = normalizeStretchedWords(candidate);
  candidate = dedupeInstructions(candidate);
  candidate = cleanupPunctuation(candidate);
  candidate = normalizeWhitespace(candidate);
  return candidate;
}

export function optimizePrompt(prompt) {
  const original = String(prompt || "").trim();
  if (!original) {
    return {
      finalPrompt: "",
      changed: false,
      reverted: false,
      reason: "Empty prompt."
    };
  }

  const originalTokens = estimateTokens(original);
  const candidate = attemptOptimize(original);
  const candidateTokens = estimateTokens(candidate);

  if (!candidate || candidate === original) {
    return {
      finalPrompt: original,
      changed: false,
      reverted: false,
      reason: "Prompt already optimized or no safe compression found."
    };
  }

  if (candidateTokens > originalTokens) {
    return {
      finalPrompt: original,
      changed: false,
      reverted: true,
      reason: "Optimization increased token count. Reverted to original prompt."
    };
  }

  return {
    finalPrompt: candidate,
    changed: true,
    reverted: false,
    reason: "Prompt optimized successfully."
  };
}
