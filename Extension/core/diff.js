function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function tokenizeWords(text) {
  const matches = text.match(/\S+/g);
  return matches || [];
}

function pushSegment(segments, type, token) {
  const last = segments[segments.length - 1];
  if (last && last.type === type) {
    last.tokens.push(token);
    return;
  }
  segments.push({ type, tokens: [token] });
}

function buildLcsDiff(a, b) {
  const n = a.length;
  const m = b.length;
  const table = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));

  for (let i = n - 1; i >= 0; i -= 1) {
    for (let j = m - 1; j >= 0; j -= 1) {
      if (a[i] === b[j]) {
        table[i][j] = table[i + 1][j + 1] + 1;
      } else {
        table[i][j] = Math.max(table[i + 1][j], table[i][j + 1]);
      }
    }
  }

  const segments = [];
  let i = 0;
  let j = 0;

  while (i < n && j < m) {
    if (a[i] === b[j]) {
      pushSegment(segments, "same", a[i]);
      i += 1;
      j += 1;
      continue;
    }

    if (table[i + 1][j] >= table[i][j + 1]) {
      pushSegment(segments, "removed", a[i]);
      i += 1;
    } else {
      pushSegment(segments, "added", b[j]);
      j += 1;
    }
  }

  while (i < n) {
    pushSegment(segments, "removed", a[i]);
    i += 1;
  }

  while (j < m) {
    pushSegment(segments, "added", b[j]);
    j += 1;
  }

  return segments;
}

function buildGreedyDiff(a, b) {
  const segments = [];
  const indexMap = new Map();

  for (let j = 0; j < b.length; j += 1) {
    const token = b[j];
    if (!indexMap.has(token)) {
      indexMap.set(token, []);
    }
    indexMap.get(token).push(j);
  }

  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) {
      pushSegment(segments, "same", a[i]);
      i += 1;
      j += 1;
      continue;
    }

    const positions = indexMap.get(a[i]) || [];
    const next = positions.find((pos) => pos >= j);
    if (typeof next === "number") {
      while (j < next) {
        pushSegment(segments, "added", b[j]);
        j += 1;
      }
      pushSegment(segments, "same", a[i]);
      i += 1;
      j += 1;
    } else {
      pushSegment(segments, "removed", a[i]);
      i += 1;
    }
  }

  while (i < a.length) {
    pushSegment(segments, "removed", a[i]);
    i += 1;
  }

  while (j < b.length) {
    pushSegment(segments, "added", b[j]);
    j += 1;
  }

  return segments;
}

export function buildWordDiff(original, optimized) {
  const originalTokens = tokenizeWords(original);
  const optimizedTokens = tokenizeWords(optimized);
  const complexity = originalTokens.length * optimizedTokens.length;

  if (complexity <= 400000) {
    return buildLcsDiff(originalTokens, optimizedTokens);
  }
  return buildGreedyDiff(originalTokens, optimizedTokens);
}

export function renderDiffHtml(original, optimized) {
  const segments = buildWordDiff(original, optimized);
  if (!segments.length) {
    return "No prompt changes.";
  }

  return segments
    .map((segment) => {
      const text = escapeHtml(segment.tokens.join(" "));
      if (segment.type === "added") {
        return `<span class="diff-added">${text}</span>`;
      }
      if (segment.type === "removed") {
        return `<span class="diff-removed">${text}</span>`;
      }
      return text;
    })
    .join(" ");
}
