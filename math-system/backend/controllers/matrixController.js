const ms = require('../services/matrixService');

function handleError(res, err) {
  return res.status(400).json({ error: err.message });
}

exports.add = (req, res) => {
  try {
    const { a, b } = req.body;
    const result = ms.add(ms.parseMatrix(a), ms.parseMatrix(b));
    res.json({ result });
  } catch (e) { handleError(res, e); }
};

exports.subtract = (req, res) => {
  try {
    const { a, b } = req.body;
    const result = ms.subtract(ms.parseMatrix(a), ms.parseMatrix(b));
    res.json({ result });
  } catch (e) { handleError(res, e); }
};

exports.multiply = (req, res) => {
  try {
    const { a, b } = req.body;
    const result = ms.multiply(ms.parseMatrix(a), ms.parseMatrix(b));
    res.json({ result });
  } catch (e) { handleError(res, e); }
};

exports.scalar = (req, res) => {
  try {
    const { matrix, scalar } = req.body;
    const result = ms.scalarMultiply(ms.parseMatrix(matrix), Number(scalar));
    res.json({ result });
  } catch (e) { handleError(res, e); }
};

exports.transposeMatrix = (req, res) => {
  try {
    const { matrix } = req.body;
    const result = ms.transpose(ms.parseMatrix(matrix));
    res.json({ result });
  } catch (e) { handleError(res, e); }
};

exports.determinantMatrix = (req, res) => {
  try {
    const { matrix } = req.body;
    const m = ms.parseMatrix(matrix);
    const result = ms.determinant(m);
    res.json({ result: Math.round(result * 1e10) / 1e10 });
  } catch (e) { handleError(res, e); }
};

exports.inverseMatrix = (req, res) => {
  try {
    const { matrix } = req.body;
    const result = ms.inverse(ms.parseMatrix(matrix));
    res.json({ result });
  } catch (e) { handleError(res, e); }
};

exports.rankMatrix = (req, res) => {
  try {
    const { matrix } = req.body;
    const result = ms.rank(ms.parseMatrix(matrix));
    res.json({ result });
  } catch (e) { handleError(res, e); }
};

exports.checkType = (req, res) => {
  try {
    const { matrix } = req.body;
    const result = ms.checkType(ms.parseMatrix(matrix));
    res.json(result);
  } catch (e) { handleError(res, e); }
};
