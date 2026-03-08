/**
 * Matrix Service — All mathematical matrix operations
 */

function parseMatrix(data) {
  if (!Array.isArray(data) || !data.every(Array.isArray)) {
    throw new Error('Invalid matrix format. Expected array of arrays.');
  }
  return data.map(row => row.map(Number));
}

function add(a, b) {
  if (a.length !== b.length || a[0].length !== b[0].length)
    throw new Error('Matrices must have the same dimensions to add.');
  return a.map((row, i) => row.map((val, j) => val + b[i][j]));
}

function subtract(a, b) {
  if (a.length !== b.length || a[0].length !== b[0].length)
    throw new Error('Matrices must have the same dimensions to subtract.');
  return a.map((row, i) => row.map((val, j) => val - b[i][j]));
}

function multiply(a, b) {
  const aRows = a.length, aCols = a[0].length;
  const bRows = b.length, bCols = b[0].length;
  if (aCols !== bRows)
    throw new Error(`Cannot multiply: A has ${aCols} columns, B has ${bRows} rows.`);
  const result = Array.from({ length: aRows }, () => new Array(bCols).fill(0));
  for (let i = 0; i < aRows; i++)
    for (let j = 0; j < bCols; j++)
      for (let k = 0; k < aCols; k++)
        result[i][j] += a[i][k] * b[k][j];
  return result;
}

function scalarMultiply(matrix, scalar) {
  return matrix.map(row => row.map(val => val * scalar));
}

function transpose(matrix) {
  const rows = matrix.length, cols = matrix[0].length;
  return Array.from({ length: cols }, (_, j) =>
    Array.from({ length: rows }, (_, i) => matrix[i][j])
  );
}

function determinant(matrix) {
  const n = matrix.length;
  if (matrix.some(row => row.length !== n))
    throw new Error('Determinant requires a square matrix.');
  if (n === 1) return matrix[0][0];
  if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
  let det = 0;
  for (let j = 0; j < n; j++) {
    const sub = matrix.slice(1).map(row => row.filter((_, ci) => ci !== j));
    det += (j % 2 === 0 ? 1 : -1) * matrix[0][j] * determinant(sub);
  }
  return det;
}

function inverse(matrix) {
  const n = matrix.length;
  if (matrix.some(row => row.length !== n))
    throw new Error('Inverse requires a square matrix.');
  const det = determinant(matrix);
  if (Math.abs(det) < 1e-10)
    throw new Error('Matrix is singular (determinant = 0); inverse does not exist.');

  // Augmented matrix [M | I]
  const aug = matrix.map((row, i) => [
    ...row.map(Number),
    ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0)),
  ]);

  // Gauss-Jordan elimination
  for (let col = 0; col < n; col++) {
    let maxRow = col;
    for (let row = col + 1; row < n; row++)
      if (Math.abs(aug[row][col]) > Math.abs(aug[maxRow][col])) maxRow = row;
    [aug[col], aug[maxRow]] = [aug[maxRow], aug[col]];
    const pivot = aug[col][col];
    aug[col] = aug[col].map(v => v / pivot);
    for (let row = 0; row < n; row++) {
      if (row === col) continue;
      const factor = aug[row][col];
      aug[row] = aug[row].map((v, ci) => v - factor * aug[col][ci]);
    }
  }

  return aug.map(row => row.slice(n).map(v => Math.round(v * 1e10) / 1e10));
}

function rank(matrix) {
  const m = matrix.map(row => [...row.map(Number)]);
  const rows = m.length, cols = m[0].length;
  let r = 0;
  for (let col = 0; col < cols && r < rows; col++) {
    let pivotRow = -1;
    for (let row = r; row < rows; row++) {
      if (Math.abs(m[row][col]) > 1e-10) { pivotRow = row; break; }
    }
    if (pivotRow === -1) continue;
    [m[r], m[pivotRow]] = [m[pivotRow], m[r]];
    const pivot = m[r][col];
    m[r] = m[r].map(v => v / pivot);
    for (let row = 0; row < rows; row++) {
      if (row === r) continue;
      const factor = m[row][col];
      m[row] = m[row].map((v, ci) => v - factor * m[r][ci]);
    }
    r++;
  }
  return r;
}

function checkType(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const isSquare = rows === cols;
  const types = [];

  const isZero = matrix.every(row => row.every(v => v === 0));
  const isDiag = isSquare && matrix.every((row, i) => row.every((v, j) => i !== j ? v === 0 : true));
  const isIdentity = isDiag && matrix.every((row, i) => row[i] === 1);
  const isSymmetric = isSquare && matrix.every((row, i) => row.every((v, j) => v === matrix[j][i]));
  const isUpperTriangular = isSquare && matrix.every((row, i) => row.every((v, j) => j < i ? v === 0 : true));
  const isLowerTriangular = isSquare && matrix.every((row, i) => row.every((v, j) => j > i ? v === 0 : true));

  if (isZero) types.push('Nula');
  if (isIdentity) types.push('Identidade');
  if (isDiag && !isIdentity) types.push('Diagonal');
  if (isUpperTriangular && !isDiag) types.push('Triangular Superior');
  if (isLowerTriangular && !isDiag) types.push('Triangular Inferior');
  if (isSymmetric && !isDiag) types.push('Simétrica');
  if (types.length === 0) types.push('Geral');

  return { types, isSquare };
}

module.exports = { parseMatrix, add, subtract, multiply, scalarMultiply, transpose, determinant, inverse, rank, checkType };
