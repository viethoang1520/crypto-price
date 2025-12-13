const express = require('express');
const router = express.Router();
const { getPrice, getMultiplePrices } = require('../controllers/priceController');

router.get('/:coinId', getPrice);
router.get('/', getMultiplePrices);

module.exports = router;