const Resource = require('../models/Resource');
const fs = require('fs');

// @desc    Upload resource (PDF/Video)
// @route   POST /api/resources
// @access  Private/Teacher
const uploadResource = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a file' });
        }

        const { title, courseId } = req.body;

        const resource = await Resource.create({
            course: courseId,
            title: title || req.file.originalname,
            type: req.file.mimetype === 'application/pdf' ? 'pdf' : 'video',
            url: req.file.path,
        });

        res.status(201).json(resource);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all resources
// @route   GET /api/resources
// @access  Private
const getResources = async (req, res) => {
    try {
        const { courseId } = req.query;
        const query = courseId ? { course: courseId } : {};

        const resources = await Resource.find(query).populate('course', 'title');
        res.json(resources);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete resource
// @route   DELETE /api/resources/:id
// @access  Private/Teacher
const deleteResource = async (req, res) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }

        // Delete file from filesystem
        if (fs.existsSync(resource.url)) {
            fs.unlinkSync(resource.url);
        }

        await resource.deleteOne();
        res.json({ message: 'Resource deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { uploadResource, getResources, deleteResource };
