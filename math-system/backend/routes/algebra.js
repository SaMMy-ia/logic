const express = require('express');
const router = express.Router();
const algebraController = require('../controllers/algebraController');

router.post('/simplify', algebraController.simplify);
router.post('/add', algebraController.addPolynomials);
router.post('/subtract', algebraController.subtractPolynomials);
router.post('/evaluate', algebraController.evaluate);
router.post('/solve', algebraController.solve);

module.exports = router;
