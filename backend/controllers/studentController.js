const Student = require('../models/Student');
const sendEmail = require('../utils/sendEmail');

// @desc    Get all students
// @route   GET /api/students
// @access  Private
const getStudents = async (req, res) => {
    try {
        const students = await Student.find().populate('user', 'name email').populate('class', 'name');
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single student
// @route   GET /api/students/:id
// @access  Private
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id)
            .populate('user', 'name email')
            .populate('class', 'name')
            .populate('guardian', 'name email');

        if (student) {
            res.json(student);
        } else {
            res.status(404).json({ message: 'Student not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create student
// @route   POST /api/students
// @access  Private/Admin
const createStudent = async (req, res) => {
    try {
        const { userId, studentId, classId, guardianId, dob, gender, address, phone, email } = req.body; // Added email to destructuring if passed directly, or fetch from user

        const student = await Student.create({
            user: userId,
            studentId,
            class: classId,
            guardian: guardianId,
            dob,
            gender,
            address,
            phone,
        });

        // Send application received email
        // Assuming we can get the email from the User model if not provided directly, 
        // but for now let's try to find the user to get the email if userId is provided
        try {
            const User = require('../models/User');
            const user = await User.findById(userId);
            if (user) {
                await sendEmail({
                    email: user.email,
                    subject: 'Application Received - HSA Portal',
                    message: `Hello ${user.name},\n\nYour application for student ID ${studentId} has been successfully recorded.\n\nWe will review it and get back to you shortly.`,
                });
            }
        } catch (error) {
            console.error('Application email failed:', error);
        }

        res.status(201).json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getStudents, getStudentById, createStudent };
