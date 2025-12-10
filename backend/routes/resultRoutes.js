const express = require('express');
const router = express.Router();
const { createResult, createBulkResults, getResults, getStudentResults } = require('../controllers/resultController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.route('/')
    .get(protect, getResults)
    .post(protect, authorize('admin', 'teacher'), createResult);

router.route('/bulk')
    .post(protect, authorize('admin', 'teacher'), createBulkResults);

router.route('/student/:studentId')
    .get(protect, getStudentResults);

module.exports = router;
