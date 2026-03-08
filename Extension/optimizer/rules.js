export const FILLER_PHRASES = [
  /\bplease\b/gi,
  /\bkindly\b/gi,
  /\bin great detail\b/gi,
  /\bstep by step\b/gi,
  /\bas an ai language model\b/gi
];

export const REDUNDANT_PATTERNS = [
  /\bcarefully\b/gi,
  /\bthoroughly\b/gi,
  /\bin a clear and concise manner\b/gi,
  /\bmake sure to\b/gi,
  /\bi want you to\b/gi
];

export const PHRASE_REWRITES = [
  { pattern: /\bmake me\b/gi, replacement: "create" },
  { pattern: /\bfor me\b/gi, replacement: "" },
  { pattern: /\bit should contain\b/gi, replacement: "include" },
  { pattern: /\bit needs to contain\b/gi, replacement: "include" },
  { pattern: /\bit must contain\b/gi, replacement: "include" },
  { pattern: /\ball my\b/gi, replacement: "my" }
];
