const express = require('express');
const router = express.Router();
const { getSlots, generateSlots } = require('../controllers/slotController');

router.get('/', getSlots);
router.post('/generate', generateSlots);

module.exports = router;
