const express = require('express');
const router = express.Router();
const controller = require('../controllers/carritos.controller');

router.get('/', controller.index);

module.exports = router;
