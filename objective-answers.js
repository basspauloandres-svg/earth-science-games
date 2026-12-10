/* Shared objective-answer comparison. Never strip a numeric sign or unit. */
window.objectiveAnswerEquals = (value, expected) => {
  const raw = String(value ?? '').trim();
  const target = String(expected).trim();
  if (!raw) return false;
  const number = /^[+-]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[+-]?\d+)?$/i;
  if (number.test(target)) {
    return number.test(raw) && Number.isFinite(Number(raw.replace(',', '.'))) &&
      Number(raw.replace(',', '.')) === Number(target.replace(',', '.'));
  }
  const normalize = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  return normalize(raw) === normalize(target);
};
