const express = require('express');
const router = express.Router();
const { uploadResource, getResources, deleteResource } = require('../controllers/resourceController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/upload');

router.route('/')
    .get(protect, getResources)
    .post(protect, authorize('teacher', 'admin'), upload.single('file'), uploadResource);

router.route('/:id')
    .delete(protect, authorize('teacher', 'admin'), deleteResource);

module.exports = router;
