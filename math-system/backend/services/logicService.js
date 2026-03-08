/**
 * Logic Service — Propositional Logic & Truth Tables
 */

// Tokenizer
function tokenize(expr) {
  const tokens = [];
  let i = 0;
  const ops = ['↔', '→', '∧', '∨', '¬', '(', ')'];
  while (i < expr.length) {
    if (expr[i] === ' ') { i++; continue; }
    let matched = false;
    for (const op of ops) {
      if (expr.startsWith(op, i)) {
        tokens.push(op);
        i += op.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      // Variable: letter(s)
      if (/[a-zA-Z]/.test(expr[i])) {
        let v = '';
        while (i < expr.length && /[a-zA-Z0-9_]/.test(expr[i])) v += expr[i++];
        tokens.push(v);
      } else {
        // Handle ASCII alternatives
        if (expr[i] === '!') { tokens.push('¬'); i++; }
        else if (expr[i] === '&') { tokens.push('∧'); i++; }
        else if (expr[i] === '|') { tokens.push('∨'); i++; }
        else if (expr[i] === '>') { tokens.push('→'); i++; }
        else if (expr[i] === '=') { tokens.push('↔'); i++; }
        else i++;
      }
    }
  }
  return tokens;
}

// Extract unique variables
function extractVariables(tokens) {
  const vars = new Set();
  for (const t of tokens)
    if (/^[a-zA-Z][a-zA-Z0-9_]*$/.test(t)) vars.add(t);
  return [...vars].sort();
}

// Generate all truth combinations
function generateCombinations(vars) {
  const count = Math.pow(2, vars.length);
  const combos = [];
  for (let i = 0; i < count; i++) {
    const row = {};
    for (let j = 0; j < vars.length; j++)
      row[vars[j]] = Boolean(i & (1 << (vars.length - 1 - j)));
    combos.push(row);
  }
  return combos;
}

// Parse and evaluate with operator precedence
// Precedence: ¬ > ∧ > ∨ > → > ↔
class Parser {
  constructor(tokens, values) {
    this.tokens = tokens;
    this.pos = 0;
    this.values = values;
  }
  peek() { return this.tokens[this.pos]; }
  consume() { return this.tokens[this.pos++]; }

  parse() { return this.parseBiconditional(); }

  parseBiconditional() {
    let left = this.parseImplication();
    while (this.peek() === '↔') {
      this.consume();
      const right = this.parseImplication();
      left = left === right;
    }
    return left;
  }

  parseImplication() {
    let left = this.parseDisjunction();
    while (this.peek() === '→') {
      this.consume();
      const right = this.parseDisjunction();
      left = !left || right;
    }
    return left;
  }

  parseDisjunction() {
    let left = this.parseConjunction();
    while (this.peek() === '∨') {
      this.consume();
      const right = this.parseConjunction();
      left = left || right;
    }
    return left;
  }

  parseConjunction() {
    let left = this.parseNegation();
    while (this.peek() === '∧') {
      this.consume();
      const right = this.parseNegation();
      left = left && right;
    }
    return left;
  }

  parseNegation() {
    if (this.peek() === '¬') {
      this.consume();
      return !this.parseNegation();
    }
    return this.parsePrimary();
  }

  parsePrimary() {
    const t = this.peek();
    if (t === '(') {
      this.consume();
      const val = this.parse();
      if (this.peek() === ')') this.consume();
      return val;
    }
    this.consume();
    if (t in this.values) return this.values[t];
    throw new Error(`Unknown variable: ${t}`);
  }
}

function evaluate(tokens, values) {
  const parser = new Parser([...tokens], values);
  return parser.parse();
}

function generateTruthTable(expression) {
  const tokens = tokenize(expression);
  const variables = extractVariables(tokens);
  if (variables.length === 0) throw new Error('No variables found in expression.');
  if (variables.length > 8) throw new Error('Too many variables (max 8).');

  const combinations = generateCombinations(variables);
  const rows = combinations.map(combo => {
    const result = evaluate(tokens, combo);
    return { ...combo, result };
  });

  const results = rows.map(r => r.result);
  const allTrue = results.every(Boolean);
  const allFalse = results.every(v => !v);
  const classification = allTrue ? 'TAUTOLOGIA' : allFalse ? 'CONTRADIÇÃO' : 'CONTINGÊNCIA';

  return { variables, rows, classification };
}

module.exports = { generateTruthTable };
