const express = require('express');
const router = express.Router();
const { getStudents, getStudentById, createStudent } = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getStudents)
    .post(protect, authorize('admin', 'teacher'), createStudent);

router.route('/:id')
    .get(protect, getStudentById);

module.exports = router;
