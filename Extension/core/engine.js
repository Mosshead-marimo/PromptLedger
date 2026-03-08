import {
  CONTEXT_WARNING_RATIO,
  DEFAULT_MODEL,
  HIGH_COST_THRESHOLD,
  HIGH_TOKEN_THRESHOLD
} from "./constants.js";
import { renderDiffHtml } from "./diff.js";
import { estimateTokens } from "../tokenizer/index.js";
import { MODELS, getModelById, listModels } from "../pricing/models.js";
import { calculateCost } from "../pricing/calculator.js";
import { detectIntent } from "../intent/detector.js";
import { optimizePrompt } from "../optimizer/optimizer.js";
import { estimateOutputTokens } from "../estimation/output.js";

function buildWarnings({ inputTokens, outputTokens, cost, model }) {
  const warnings = [];

  if (inputTokens > model.contextWindow * CONTEXT_WARNING_RATIO) {
    warnings.push("Prompt exceeds 80% of model context window.");
  }

  if (inputTokens > model.contextWindow) {
    warnings.push("Prompt exceeds model context window.");
  }

  if (inputTokens >= HIGH_TOKEN_THRESHOLD) {
    warnings.push("High token count detected.");
  }

  if (cost > HIGH_COST_THRESHOLD) {
    warnings.push("Estimated cost above $0.05.");
  }

  const outputGrowthRatio = inputTokens > 0 ? outputTokens / inputTokens : 0;
  if (inputTokens >= 100 && outputGrowthRatio > 1.25) {
    warnings.push("Output tokens predicted to exceed input tokens.");
  }

  return warnings;
}

function buildComparisonRows(inputTokens, outputTokens) {
  return listModels().map((model) => ({
    modelId: model.id,
    modelName: model.label,
    inputTokens,
    outputTokens,
    contextWindow: model.contextWindow,
    cost: calculateCost({
      inputTokens,
      outputTokens,
      inputPricePer1k: model.inputPricePer1k,
      outputPricePer1k: model.outputPricePer1k
    })
  }));
}

export function analyzePrompt(rawPrompt, selectedModelId = DEFAULT_MODEL) {
  const defaultModel = MODELS[DEFAULT_MODEL] || listModels()[0] || null;
  const prompt = typeof rawPrompt === "string" ? rawPrompt.trim() : "";
  if (!prompt) {
    return {
      prompt,
      optimizedPrompt: "",
      inputTokens: 0,
      outputTokens: 0,
      costComparison: buildComparisonRows(0, 0),
      selectedModel: defaultModel,
      warnings: ["Prompt is empty."],
      diffHtml: "No prompt changes.",
      optimization: {
        changed: false,
        reverted: false,
        reason: "Empty prompt."
      }
    };
  }

  const selectedModel = getModelById(selectedModelId);
  const model = selectedModel || defaultModel;
  if (!model) {
    throw new Error("No model configuration found.");
  }

  const intent = detectIntent(prompt);
  const originalTokens = estimateTokens(prompt);
  const optimization = optimizePrompt(prompt);
  const finalPrompt = optimization.finalPrompt;
  const finalTokens = estimateTokens(finalPrompt);
  const outputTokens = estimateOutputTokens({
    inputTokens: finalTokens,
    intent
  });

  const selectedModelCost = calculateCost({
    inputTokens: finalTokens,
    outputTokens,
    inputPricePer1k: model.inputPricePer1k,
    outputPricePer1k: model.outputPricePer1k
  });

  const warnings = buildWarnings({
    inputTokens: finalTokens,
    outputTokens,
    cost: selectedModelCost,
    model
  });

  if (!selectedModel && selectedModelId) {
    warnings.push(`Unsupported model "${selectedModelId}". Falling back to ${model.label}.`);
  }

  return {
    prompt,
    optimizedPrompt: finalPrompt,
    inputTokens: finalTokens,
    outputTokens,
    originalTokens,
    selectedModel: model,
    warnings,
    costComparison: buildComparisonRows(finalTokens, outputTokens),
    diffHtml: renderDiffHtml(prompt, finalPrompt),
    optimization,
    intent
  };
}
