/**
 * Sets Service — Set Theory Operations
 */

function parseSet(input) {
  // Accept formats: {1,2,3} or 1,2,3 or 1 2 3
  const clean = input.replace(/[{}\[\]]/g, '').trim();
  if (!clean) return new Set();
  const elements = clean.split(/[\s,]+/).filter(Boolean);
  return new Set(elements);
}

function setToArray(set) {
  return [...set].sort((a, b) => {
    const na = Number(a), nb = Number(b);
    if (!isNaN(na) && !isNaN(nb)) return na - nb;
    return String(a).localeCompare(String(b));
  });
}

function union(...sets) {
  const result = new Set();
  for (const s of sets) for (const el of s) result.add(el);
  return result;
}

function intersection(a, b, ...rest) {
  let result = new Set([...a].filter(x => b.has(x)));
  for (const s of rest) result = new Set([...result].filter(x => s.has(x)));
  return result;
}

function difference(a, b) {
  return new Set([...a].filter(x => !b.has(x)));
}

function symmetricDifference(a, b) {
  const aMinusB = difference(a, b);
  const bMinusA = difference(b, a);
  return union(aMinusB, bMinusA);
}

function complement(a, universal) {
  if (!universal || universal.size === 0)
    throw new Error('Universal set (U) is required for complement calculation.');
  return difference(universal, a);
}

function isSubset(a, b) {
  return [...a].every(x => b.has(x));
}

function isProperSubset(a, b) {
  return isSubset(a, b) && a.size < b.size;
}

module.exports = {
  parseSet,
  setToArray,
  union,
  intersection,
  difference,
  symmetricDifference,
  complement,
  isSubset,
  isProperSubset,
};
