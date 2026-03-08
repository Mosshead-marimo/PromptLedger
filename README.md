# PromptLedger

**PromptLedger** is a browser extension that helps developers understand, optimize, and reduce the cost of Large Language Model (LLM) prompts. It analyzes prompts locally in the browser, estimates token usage and pricing across multiple models, and suggests optimized prompts that maintain intent while reducing token overhead.

PromptLedger is designed as a **developer productivity tool** for anyone working with AI systems such as ChatGPT, Claude, or other LLM-based platforms.

---

## ?? Features

### 1. Prompt Cost Analysis

PromptLedger estimates the token usage of any prompt and calculates the approximate cost when using popular models such as:

* GPT-4o
* GPT-4
* Claude-3

It provides a breakdown including:

* Input tokens
* Estimated output tokens
* Cost per request

---

### 2. Prompt Optimization

The extension automatically optimizes prompts by removing unnecessary verbosity and redundant phrasing while preserving the intent.

Examples of removed patterns include:

* “please”
* “kindly”
* “in great detail”
* “step by step”
* redundant instructions

The optimizer guarantees:

* optimized prompts **never exceed the original token count**
* prompts are **never optimized repeatedly**
* meaning and structure are preserved

---

### 3. Prompt Diff Visualization

PromptLedger shows a visual comparison between the **original prompt** and the **optimized prompt**.

The diff viewer highlights:

* removed words
* added words
* structural changes

This allows developers to clearly see what was changed and why.

---

### 4. Model Cost Comparison Dashboard

PromptLedger calculates estimated costs across multiple models so developers can compare pricing instantly.

Example output:

| Model    | Input Tokens | Output Tokens | Estimated Cost |
| -------- | ------------ | ------------- | -------------- |
| GPT-4o   | 120          | 150           | $0.0032        |
| GPT-4    | 120          | 150           | $0.0115        |
| Claude-3 | 120          | 150           | $0.0056        |

This helps developers make better decisions about which model to use.

---

### 5. Context Window Warnings

PromptLedger warns users when prompts become expensive or approach model limits.

Warnings include:

* context window overflow
* large token counts
* unusually high estimated cost

Example warnings:

? Prompt exceeds 80% of model context window
? Estimated cost above expected threshold
? Predicted output tokens exceed input tokens

---

### 6. Live Token Counter

While typing a prompt, PromptLedger displays a **live token estimate** so users immediately understand how prompt changes affect cost.

---

### 7. Page Integration

PromptLedger can detect prompts directly from webpages.

The extension:

* detects the active textarea
* reads the prompt automatically
* allows replacing the prompt with the optimized version

This works with:

* ChatGPT
* Claude
* Gemini
* any webpage containing a prompt input box

---

## ?? How Token Estimation Works

PromptLedger uses a deterministic approximation method:

```text
1 token ˜ 4 characters
```

Additional adjustments account for:

* newlines
* formatting characters
* structured text

This provides a fast and reliable estimation without needing server-side tokenization.

---

## ?? Cost Calculation

PromptLedger estimates cost using the formula:

```text
cost =
(input_tokens / 1000 * input_price)
+
(output_tokens / 1000 * output_price)
```

Example model pricing:

| Model    | Input              | Output             |
| -------- | ------------------ | ------------------ |
| GPT-4o   | $0.005 / 1k tokens | $0.015 / 1k tokens |
| GPT-4    | $0.03 / 1k tokens  | $0.06 / 1k tokens  |
| Claude-3 | $0.008 / 1k tokens | $0.024 / 1k tokens |

---

## ?? Installation

1. Clone the repository

```bash
git clone https://github.com/yourusername/promptledger.git
```

2. Open Chrome

3. Navigate to

```
chrome://extensions/
```

4. Enable **Developer Mode**

5. Click **Load Unpacked**

6. Select the extension folder.

PromptLedger will now appear in your browser toolbar.

---

## ?? Privacy

PromptLedger runs **entirely locally** inside your browser.

* No external servers
* No data collection
* No analytics
* No prompts are transmitted anywhere

Your prompts remain private.

---

## ?? Use Cases

PromptLedger is useful for:

* AI developers
* prompt engineers
* ML engineers
* AI startups optimizing inference costs
* developers building LLM-based products

---

## ?? Future Improvements

Planned enhancements include:

* improved tokenizer accuracy
* additional model pricing integrations
* team usage analytics
* batch prompt analysis
* prompt cost history tracking

---

## ?? License

MIT License

---

## ? Contributing

Contributions are welcome.
If you have ideas for improving prompt optimization or cost estimation, feel free to open an issue or submit a pull request.

---

**PromptLedger** — Understand your prompts. Optimize your costs.

