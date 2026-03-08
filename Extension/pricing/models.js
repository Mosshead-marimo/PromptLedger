export const MODELS = 
  {
  "gpt-5.4-thinking": {
    "id": "gpt-5.4-thinking",
    "label": "GPT-5.4 Thinking",
    "inputPricePer1k": 0.015,
    "outputPricePer1k": 0.09,
    "contextWindow": 272000
  },
  "gpt-5.3-instant": {
    "id": "gpt-5.3-instant",
    "label": "GPT-5.3 Instant",
    "inputPricePer1k": 0.00175,
    "outputPricePer1k": 0.014,
    "contextWindow": 128000
  },
  "gpt-5-mini": {
    "id": "gpt-5-mini",
    "label": "GPT-5 Mini",
    "inputPricePer1k": 0.000125,
    "outputPricePer1k": 0.001,
    "contextWindow": 128000
  },
  "gpt-4o": {
    "id": "gpt-4o",
    "label": "GPT-4o",
    "inputPricePer1k": 0.00125,
    "outputPricePer1k": 0.005,
    "contextWindow": 128000
  },
  "claude-4.6-opus": {
    "id": "claude-4.6-opus",
    "label": "Claude 4.6 Opus",
    "inputPricePer1k": 0.005,
    "outputPricePer1k": 0.025,
    "contextWindow": 200000
  },
  "claude-4.6-sonnet": {
    "id": "claude-4.6-sonnet",
    "label": "Claude 4.6 Sonnet",
    "inputPricePer1k": 0.003,
    "outputPricePer1k": 0.015,
    "contextWindow": 200000
  },
  "gemini-2.5-flash": {
    "id": "gemini-2.5-flash",
    "label": "Gemini 2.5 Flash",
    "inputPricePer1k": 0.00015,
    "outputPricePer1k": 0.0006,
    "contextWindow": 1000000
  },
  "o3-mini": {
    "id": "o3-mini",
    "label": "o3-mini",
    "inputPricePer1k": 0.00055,
    "outputPricePer1k": 0.0022,
    "contextWindow": 128000
  }
}

export function getModelById(modelId) {
  return MODELS[modelId] || null;
}

export function listModels() {
  return Object.values(MODELS);
}
