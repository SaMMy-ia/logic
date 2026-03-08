const express = require('express');
const router = express.Router();
const setsController = require('../controllers/setsController');

router.post('/union', setsController.unionSets);
router.post('/intersection', setsController.intersectionSets);
router.post('/difference', setsController.differenceSets);
router.post('/symmetric-difference', setsController.symmetricDifferenceSets);
router.post('/complement', setsController.complementSet);
router.post('/subset', setsController.subsetCheck);
router.post('/cardinality', setsController.cardinality);

module.exports = router;
