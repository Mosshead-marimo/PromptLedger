export function calculateCost({
  inputTokens,
  outputTokens,
  inputPricePer1k,
  outputPricePer1k
}) {
  const safeInputTokens = Math.max(0, Number(inputTokens) || 0);
  const safeOutputTokens = Math.max(0, Number(outputTokens) || 0);
  const safeInputPrice = Math.max(0, Number(inputPricePer1k) || 0);
  const safeOutputPrice = Math.max(0, Number(outputPricePer1k) || 0);

  const inputCost = (safeInputTokens / 1000) * safeInputPrice;
  const outputCost = (safeOutputTokens / 1000) * safeOutputPrice;
  const total = inputCost + outputCost;
  return Math.max(0, total);
}
