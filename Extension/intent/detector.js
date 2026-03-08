import { INTENT_RULES } from "./rules.js";

export function detectIntent(prompt) {
  const text = String(prompt || "");
  const matched = INTENT_RULES.find((rule) => rule.pattern.test(text));

  if (!matched) {
    return {
      name: "general",
      outputRatio: 0.65
    };
  }

  return {
    name: matched.name,
    outputRatio: matched.ratio
  };
}
