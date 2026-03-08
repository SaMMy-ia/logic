const ls = require('../services/logicService');

exports.truthTable = (req, res) => {
  try {
    const { expression } = req.body;
    if (!expression) return res.status(400).json({ error: 'Expression is required.' });
    const result = ls.generateTruthTable(expression);
    res.json(result);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};
