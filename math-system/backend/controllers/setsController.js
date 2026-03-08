const ss = require('../services/setsService');

function handleError(res, e) {
  return res.status(400).json({ error: e.message });
}

exports.unionSets = (req, res) => {
  try {
    const { sets } = req.body;
    if (!sets || !Array.isArray(sets)) return res.status(400).json({ error: 'Provide an array of sets.' });
    const parsed = sets.map(ss.parseSet);
    const result = ss.union(...parsed);
    res.json({ result: ss.setToArray(result), cardinality: result.size });
  } catch (e) { handleError(res, e); }
};

exports.intersectionSets = (req, res) => {
  try {
    const { sets } = req.body;
    if (!sets || sets.length < 2) return res.status(400).json({ error: 'Provide at least 2 sets.' });
    const parsed = sets.map(ss.parseSet);
    const result = ss.intersection(...parsed);
    res.json({ result: ss.setToArray(result), cardinality: result.size });
  } catch (e) { handleError(res, e); }
};

exports.differenceSets = (req, res) => {
  try {
    const { a, b } = req.body;
    const result = ss.difference(ss.parseSet(a), ss.parseSet(b));
    res.json({ result: ss.setToArray(result), cardinality: result.size });
  } catch (e) { handleError(res, e); }
};

exports.symmetricDifferenceSets = (req, res) => {
  try {
    const { a, b } = req.body;
    const result = ss.symmetricDifference(ss.parseSet(a), ss.parseSet(b));
    res.json({ result: ss.setToArray(result), cardinality: result.size });
  } catch (e) { handleError(res, e); }
};

exports.complementSet = (req, res) => {
  try {
    const { a, universal } = req.body;
    const result = ss.complement(ss.parseSet(a), ss.parseSet(universal));
    res.json({ result: ss.setToArray(result), cardinality: result.size });
  } catch (e) { handleError(res, e); }
};

exports.subsetCheck = (req, res) => {
  try {
    const { a, b } = req.body;
    const setA = ss.parseSet(a), setB = ss.parseSet(b);
    const isSubset = ss.isSubset(setA, setB);
    const isProper = ss.isProperSubset(setA, setB);
    res.json({
      isSubset,
      isProperSubset: isProper,
      message: isProper
        ? 'A é um subconjunto próprio de B'
        : isSubset
          ? 'A é um subconjunto de B (igual)'
          : 'A não é subconjunto de B',
    });
  } catch (e) { handleError(res, e); }
};

exports.cardinality = (req, res) => {
  try {
    const { sets } = req.body;
    if (!sets || !Array.isArray(sets)) return res.status(400).json({ error: 'Provide an array of sets.' });
    const result = sets.map((s, i) => {
      const parsed = ss.parseSet(s);
      return { label: `Conjunto ${String.fromCharCode(65 + i)}`, elements: ss.setToArray(parsed), cardinality: parsed.size };
    });
    res.json({ result });
  } catch (e) { handleError(res, e); }
};
