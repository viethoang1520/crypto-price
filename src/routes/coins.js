const express = require('express');
const router = express.Router();

const { searchCoin } = require('../controllers/priceController');

router.get('/', searchCoin);

module.exports = router;