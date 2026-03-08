const cs = require('../services/conversionService');

exports.convert = (req, res) => {
  try {
    const { value, fromBase } = req.body;
    if (!value || !fromBase) return res.status(400).json({ error: 'value and fromBase are required.' });
    const bases = { decimal: 10, binary: 2, octal: 8, hexadecimal: 16 };
    const base = bases[fromBase];
    if (!base) return res.status(400).json({ error: `Invalid base. Use: ${Object.keys(bases).join(', ')}` });
    const result = cs.convertAll(value, base);
    res.json(result);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
};
