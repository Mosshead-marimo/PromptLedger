function getEditableElement() {
  const active = document.activeElement;

  if (active && active.tagName === "TEXTAREA") {
    return active;
  }

  if (active && active.tagName === "INPUT") {
    const allowedTypes = ["text", "search", "url", "email"];
    if (allowedTypes.includes(active.type)) {
      return active;
    }
  }

  if (active && active.isContentEditable) {
    return active;
  }

  const fallbackTextarea = document.querySelector("textarea");
  if (fallbackTextarea) {
    return fallbackTextarea;
  }

  const fallbackInput = document.querySelector(
    'input[type="text"], input[type="search"], input[type="url"], input[type="email"]'
  );
  if (fallbackInput) {
    return fallbackInput;
  }

  return document.querySelector("[contenteditable='true']");
}

function readElementText(element) {
  if (!element) {
    return "";
  }
  if (typeof element.value === "string") {
    return element.value;
  }
  return element.innerText || "";
}

function writeElementText(element, text) {
  if (typeof element.value === "string") {
    element.value = text;
    element.dispatchEvent(new Event("input", { bubbles: true }));
    element.dispatchEvent(new Event("change", { bubbles: true }));
    return;
  }

  element.innerText = text;
  element.dispatchEvent(new InputEvent("input", { bubbles: true, data: text }));
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  try {
    if (!message || typeof message.type !== "string") {
      sendResponse({ ok: false, error: "Invalid message format." });
      return false;
    }

    const element = getEditableElement();
    if (!element) {
      sendResponse({ ok: false, error: "No active textarea or editable field found." });
      return false;
    }

    if (message.type === "GET_ACTIVE_TEXT") {
      sendResponse({ ok: true, text: readElementText(element) });
      return false;
    }

    if (message.type === "SET_ACTIVE_TEXT") {
      writeElementText(element, String(message.text || ""));
      sendResponse({ ok: true });
      return false;
    }

    sendResponse({ ok: false, error: `Unsupported message type: ${message.type}` });
    return false;
  } catch (error) {
    sendResponse({
      ok: false,
      error: `Content script failure: ${error.message || "unknown error"}`
    });
    return false;
  }
});
