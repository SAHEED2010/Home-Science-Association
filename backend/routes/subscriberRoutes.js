const express = require('express');
const router = express.Router();
const { subscribe, unsubscribe } = require('../controllers/subscriberController');

router.post('/', subscribe);
router.delete('/', unsubscribe);

module.exports = router;
