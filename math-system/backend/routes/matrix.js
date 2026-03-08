const express = require('express');
const router = express.Router();
const matrixController = require('../controllers/matrixController');

router.post('/add', matrixController.add);
router.post('/subtract', matrixController.subtract);
router.post('/multiply', matrixController.multiply);
router.post('/scalar', matrixController.scalar);
router.post('/transpose', matrixController.transposeMatrix);
router.post('/determinant', matrixController.determinantMatrix);
router.post('/inverse', matrixController.inverseMatrix);
router.post('/rank', matrixController.rankMatrix);
router.post('/check-type', matrixController.checkType);

module.exports = router;
