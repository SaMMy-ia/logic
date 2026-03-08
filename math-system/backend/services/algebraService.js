/**
 * Algebra Service — Polynomial and Expression Operations
 */

// Simple polynomial parser: handles expressions like 2x^2 + 3x - 5
// Returns array of { coef, variable, exp }

function parseExpression(expr) {
  // Normalize: remove spaces, handle implicit multiplications
  let e = expr.replace(/\s+/g, '');
  // Insert + before - that is not at the start
  e = e.replace(/([^+\-\^*\/([])(-)/g, '$1+-');
  // Split by +
  const rawTerms = e.split('+').filter(t => t !== '');
  const terms = [];
  for (const raw of rawTerms) {
    if (!raw) continue;
    const term = parseTerm(raw.trim());
    if (term) terms.push(term);
  }
  return terms;
}

function parseTerm(raw) {
  if (!raw) return null;
  // Match: coef? variable? ^exp?
  // Examples: 2x^2, -3x, 5, x^3, -x
  const pattern = /^([+-]?\d*\.?\d*)\*?([a-zA-Z]?)(\^([+-]?\d+))?$/;
  const match = raw.match(pattern);
  if (!match) return { coef: NaN, variable: '', exp: 0, raw };

  let coef = match[1];
  const variable = match[2] || '';
  const exp = match[4] ? parseInt(match[4]) : (variable ? 1 : 0);

  if (coef === '' || coef === '+') coef = 1;
  else if (coef === '-') coef = -1;
  else coef = parseFloat(coef);

  return { coef, variable, exp };
}

function collectLikeTerms(terms) {
  const map = new Map();
  for (const t of terms) {
    const key = `${t.variable}_${t.exp}`;
    if (map.has(key)) {
      map.get(key).coef += t.coef;
    } else {
      map.set(key, { ...t });
    }
  }
  return [...map.values()]
    .filter(t => t.coef !== 0)
    .sort((a, b) => {
      if (a.variable && !b.variable) return -1;
      if (!a.variable && b.variable) return 1;
      return b.exp - a.exp;
    });
}

function termsToString(terms) {
  if (terms.length === 0) return '0';
  return terms.map((t, i) => {
    const sign = i === 0 ? (t.coef < 0 ? '-' : '') : (t.coef < 0 ? ' - ' : ' + ');
    const absCoef = Math.abs(t.coef);
    let coefStr = '';
    if (t.variable) {
      coefStr = absCoef === 1 ? '' : absCoef.toString();
    } else {
      coefStr = absCoef.toString();
    }
    const expStr = t.exp > 1 ? `^${t.exp}` : '';
    return `${sign}${coefStr}${t.variable}${expStr}`;
  }).join('');
}

function simplify(expression) {
  const terms = parseExpression(expression);
  const simplified = collectLikeTerms(terms);
  return {
    original: expression,
    result: termsToString(simplified),
    steps: simplified.map(t => ({
      coef: t.coef,
      variable: t.variable,
      exp: t.exp,
      term: termsToString([t]),
    })),
  };
}

function addPolynomials(a, b) {
  const termsA = parseExpression(a);
  const termsB = parseExpression(b);
  const result = collectLikeTerms([...termsA, ...termsB]);
  return {
    expressionA: a,
    expressionB: b,
    result: termsToString(result),
  };
}

function subtractPolynomials(a, b) {
  const termsA = parseExpression(a);
  const termsB = parseExpression(b).map(t => ({ ...t, coef: -t.coef }));
  const result = collectLikeTerms([...termsA, ...termsB]);
  return {
    expressionA: a,
    expressionB: b,
    result: termsToString(result),
  };
}

function evaluateAt(expression, varName, value) {
  const terms = parseExpression(expression);
  let total = 0;
  for (const t of terms) {
    if (t.variable === varName) {
      total += t.coef * Math.pow(value, t.exp);
    } else if (!t.variable) {
      total += t.coef;
    } else {
      throw new Error(`Expression contains variable "${t.variable}" which was not substituted.`);
    }
  }
  return {
    expression,
    variable: varName,
    value,
    result: total,
    steps: terms.map(t => {
      if (t.variable === varName) {
        return `${t.coef} × ${value}^${t.exp} = ${t.coef * Math.pow(value, t.exp)}`;
      }
      return `${t.coef}`;
    }),
  };
}

// Solve ax + b = 0  (linear only)
function solveLinear(expression) {
  const terms = parseExpression(expression);
  const simplified = collectLikeTerms(terms);
  const varTerms = simplified.filter(t => t.variable && t.exp === 1);
  const constTerms = simplified.filter(t => !t.variable);
  const higherTerms = simplified.filter(t => t.variable && t.exp > 1);

  if (higherTerms.length > 0)
    throw new Error('Only linear equations (degree 1) can be solved with this tool.');
  if (varTerms.length === 0)
    throw new Error('No variable found. Cannot solve.');

  const a = varTerms.reduce((sum, t) => sum + t.coef, 0);
  const b = constTerms.reduce((sum, t) => sum + t.coef, 0);

  if (Math.abs(a) < 1e-10)
    throw new Error('Coefficient of variable is 0, equation has no unique solution.');

  const solution = -b / a;
  const variable = varTerms[0].variable;

  return {
    expression,
    equation: `${termsToString(simplified)} = 0`,
    variable,
    solution: Math.round(solution * 1e10) / 1e10,
    steps: [
      `Simplificado: ${termsToString(simplified)} = 0`,
      `Coeficiente de ${variable}: ${a}`,
      `Constante: ${b}`,
      `${variable} = -${b} / ${a} = ${solution}`,
    ],
  };
}

module.exports = { simplify, addPolynomials, subtractPolynomials, evaluateAt, solveLinear };
