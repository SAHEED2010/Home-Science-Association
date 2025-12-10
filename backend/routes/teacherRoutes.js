const express = require('express');
const router = express.Router();
const { getTeachers, getTeacherById } = require('../controllers/teacherController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getTeachers);

router.route('/:id')
    .get(protect, getTeacherById);

module.exports = router;
