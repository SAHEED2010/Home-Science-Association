const express = require('express');
const router = express.Router();
const { getClasses } = require('../controllers/classController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getClasses);

module.exports = router;
