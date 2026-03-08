const express = require('express');
const router = express.Router();
const logicController = require('../controllers/logicController');

router.post('/truth-table', logicController.truthTable);

module.exports = router;
