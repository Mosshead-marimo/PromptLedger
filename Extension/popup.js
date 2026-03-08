import { analyzePrompt } from "./core/engine.js";
import { estimateTokens } from "./tokenizer/index.js";
import { listModels } from "./pricing/models.js";

const promptInput = document.getElementById("prompt");
const modelSelect = document.getElementById("model");
const tokenCount = document.getElementById("tokenCount");
const warningsList = document.getElementById("warnings");
const optimizedPrompt = document.getElementById("optimizedPrompt");
const diffPanel = document.getElementById("diffPanel");
const costTableBody = document.getElementById("costTableBody");
const analyzeButton = document.getElementById("analyze");
const replaceButton = document.getElementById("replace");

let lastAnalysis = null;

function populateModelDropdown() {
  const models = listModels();
  modelSelect.innerHTML = "";

  models.forEach((model) => {
    const option = document.createElement("option");
    option.value = model.id;
    option.textContent = model.label;
    modelSelect.appendChild(option);
  });

  if (!models.length) {
    const option = document.createElement("option");
    option.value = "";
    option.textContent = "No models configured";
    modelSelect.appendChild(option);
    modelSelect.disabled = true;
    return;
  }

  if (!models.some((model) => model.id === modelSelect.value)) {
    modelSelect.value = models[0].id;
  }
}

function renderWarnings(warnings = []) {
  warningsList.innerHTML = "";
  if (!warnings.length) {
    const item = document.createElement("li");
    item.textContent = "No warnings detected.";
    warningsList.appendChild(item);
    return;
  }
  warnings.forEach((warning) => {
    const item = document.createElement("li");
    item.textContent = `Warning: ${warning}`;
    warningsList.appendChild(item);
  });
}

function renderCostTable(rows = []) {
  costTableBody.innerHTML = "";
  rows.forEach((row) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${row.modelName}</td>
      <td>${row.inputTokens}</td>
      <td>${row.outputTokens}</td>
      <td>${row.contextWindow.toLocaleString()}</td>
      <td>$${row.cost.toFixed(6)}</td>
    `;
    costTableBody.appendChild(tr);
  });
}

function updateLiveTokenCount() {
  try {
    tokenCount.textContent = String(estimateTokens(promptInput.value));
  } catch (_error) {
    tokenCount.textContent = "0";
  }
}

function showError(message) {
  renderWarnings([message]);
}

async function getActiveTabId() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  return tabs?.[0]?.id ?? null;
}

async function loadPromptFromActivePage() {
  try {
    const tabId = await getActiveTabId();
    if (!tabId) {
      return;
    }

    const response = await chrome.tabs.sendMessage(tabId, {
      type: "GET_ACTIVE_TEXT"
    });
    if (response?.ok && typeof response.text === "string" && response.text.trim()) {
      promptInput.value = response.text;
      updateLiveTokenCount();
    }
  } catch (_error) {
    // Content script may not be available on chrome:// pages.
  }
}

function runAnalysis() {
  try {
    if (!modelSelect.value) {
      showError("No pricing models available. Update pricing/models.js.");
      return;
    }
    lastAnalysis = analyzePrompt(promptInput.value, modelSelect.value);
    optimizedPrompt.value = lastAnalysis.optimizedPrompt;
    diffPanel.innerHTML = lastAnalysis.diffHtml;
    renderWarnings(lastAnalysis.warnings);
    renderCostTable(lastAnalysis.costComparison);
    updateLiveTokenCount();
  } catch (error) {
    showError(`Analysis error: ${error.message}`);
  }
}

async function replacePromptOnPage() {
  try {
    if (!lastAnalysis) {
      runAnalysis();
    }
    if (!lastAnalysis) {
      return;
    }

    const tabId = await getActiveTabId();
    if (!tabId) {
      showError("Could not determine active tab.");
      return;
    }

    const response = await chrome.tabs.sendMessage(tabId, {
      type: "SET_ACTIVE_TEXT",
      text: lastAnalysis.optimizedPrompt
    });

    if (!response?.ok) {
      showError(response?.error || "Failed to replace prompt in page.");
    }
  } catch (error) {
    showError(`Content script communication error: ${error.message}`);
  }
}

promptInput.addEventListener("input", updateLiveTokenCount);
analyzeButton.addEventListener("click", runAnalysis);
replaceButton.addEventListener("click", replacePromptOnPage);

populateModelDropdown();
updateLiveTokenCount();
renderWarnings([]);
loadPromptFromActivePage();
