function countMatches(text, regex) {
  const matches = text.match(regex);
  return matches ? matches.length : 0;
}

export function estimateTokensApprox(text) {
  if (!text || typeof text !== "string") {
    return 0;
  }

  const chars = text.length;
  const baseTokens = Math.ceil(chars / 4);

  const newlinePenalty = countMatches(text, /\n/g) * 0.5;
  const jsonPenalty = countMatches(text, /[{}\[\]]/g) * 0.35;
  const formattingPenalty = countMatches(text, /[`*_#>|~-]/g) * 0.2;

  const total = Math.ceil(baseTokens + newlinePenalty + jsonPenalty + formattingPenalty);
  return Math.max(0, total);
}
