/**
 * Conversion Service — Number System Conversions
 */

function parseNumber(value, fromBase) {
  const parsed = parseInt(value, fromBase);
  if (isNaN(parsed)) throw new Error(`Invalid number "${value}" for base ${fromBase}.`);
  return parsed;
}

function convertAll(value, fromBase) {
  const decimal = parseNumber(value.toString().toUpperCase(), fromBase);
  if (decimal < 0) throw new Error('Negative numbers not supported.');

  return {
    decimal: decimal.toString(10),
    binary: decimal.toString(2),
    octal: decimal.toString(8),
    hexadecimal: decimal.toString(16).toUpperCase(),
    steps: generateSteps(decimal, fromBase),
  };
}

function generateSteps(decimal, fromBase) {
  const steps = { toDecimal: [], toBinary: [], toOctal: [], toHex: [] };

  // Steps for division method to binary
  let n = decimal;
  const binarySteps = [];
  if (n === 0) binarySteps.push({ quotient: 0, remainder: 0 });
  while (n > 0) {
    binarySteps.push({ quotient: Math.floor(n / 2), remainder: n % 2 });
    n = Math.floor(n / 2);
  }
  steps.toBinary = binarySteps;

  // Steps for octal
  n = decimal;
  const octalSteps = [];
  if (n === 0) octalSteps.push({ quotient: 0, remainder: 0 });
  while (n > 0) {
    octalSteps.push({ quotient: Math.floor(n / 8), remainder: n % 8 });
    n = Math.floor(n / 8);
  }
  steps.toOctal = octalSteps;

  // Steps for hex
  n = decimal;
  const hexSteps = [];
  if (n === 0) hexSteps.push({ quotient: 0, remainder: '0' });
  while (n > 0) {
    const rem = n % 16;
    hexSteps.push({
      quotient: Math.floor(n / 16),
      remainder: rem.toString(16).toUpperCase(),
    });
    n = Math.floor(n / 16);
  }
  steps.toHex = hexSteps;

  return steps;
}

module.exports = { convertAll };
