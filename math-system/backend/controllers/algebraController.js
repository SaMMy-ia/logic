const as = require('../services/algebraService');

function handleError(res, e) {
  return res.status(400).json({ error: e.message });
}

exports.simplify = (req, res) => {
  try {
    const { expression } = req.body;
    if (!expression) return res.status(400).json({ error: 'expression is required.' });
    res.json(as.simplify(expression));
  } catch (e) { handleError(res, e); }
};

exports.addPolynomials = (req, res) => {
  try {
    const { a, b } = req.body;
    if (!a || !b) return res.status(400).json({ error: 'Expressions a and b are required.' });
    res.json(as.addPolynomials(a, b));
  } catch (e) { handleError(res, e); }
};

exports.subtractPolynomials = (req, res) => {
  try {
    const { a, b } = req.body;
    if (!a || !b) return res.status(400).json({ error: 'Expressions a and b are required.' });
    res.json(as.subtractPolynomials(a, b));
  } catch (e) { handleError(res, e); }
};

exports.evaluate = (req, res) => {
  try {
    const { expression, variable, value } = req.body;
    if (!expression || !variable || value === undefined)
      return res.status(400).json({ error: 'expression, variable, and value are required.' });
    res.json(as.evaluateAt(expression, variable, Number(value)));
  } catch (e) { handleError(res, e); }
};

exports.solve = (req, res) => {
  try {
    const { expression } = req.body;
    if (!expression) return res.status(400).json({ error: 'expression is required.' });
    res.json(as.solveLinear(expression));
  } catch (e) { handleError(res, e); }
};
