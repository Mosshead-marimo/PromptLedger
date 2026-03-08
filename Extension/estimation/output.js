export function estimateOutputTokens({ inputTokens, intent }) {
  const safeInput = Math.max(0, Number(inputTokens) || 0);
  const ratio = Math.max(0.2, Math.min(1.5, Number(intent?.outputRatio) || 0.65));
  const structuralOverhead = Math.ceil(safeInput * 0.06) + 24;
  const estimate = Math.ceil(safeInput * ratio + structuralOverhead);
  return Math.max(0, estimate);
}
