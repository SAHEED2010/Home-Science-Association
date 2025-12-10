const Result = require('../models/Result');
const Student = require('../models/Student');

// @desc    Create/Add result
// @route   POST /api/results
// @access  Private/Admin
const createResult = async (req, res) => {
    try {
        const { studentId, examTitle, subject, score, grade, term, session } = req.body;

        const student = await Student.findById(studentId);

        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }

        // Check for duplicate result
        const resultExists = await Result.findOne({
            student: studentId,
            subject,
            term,
            session,
            examTitle
        });

        if (resultExists) {
            return res.status(400).json({ message: 'Result already exists for this student, subject, and term.' });
        }

        const result = await Result.create({
            student: studentId,
            examTitle,
            subject,
            score,
            grade,
            term,
            session,
        });

        res.status(201).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Bulk upload results
// @route   POST /api/results/bulk
// @access  Private/Admin
const createBulkResults = async (req, res) => {
    try {
        const { results } = req.body; // Expecting an array of result objects

        if (!results || !Array.isArray(results) || results.length === 0) {
            return res.status(400).json({ message: 'Please provide an array of results' });
        }

        const processedResults = [];
        const errors = [];

        for (const resultData of results) {
            const { studentId, examTitle, subject, score, grade, term, session } = resultData;

            // Basic validation
            if (!studentId || !subject || !score || !term || !session) {
                errors.push({ result: resultData, message: 'Missing required fields' });
                continue;
            }

            // Check if student exists
            const student = await Student.findById(studentId);
            if (!student) {
                errors.push({ result: resultData, message: `Student ID ${studentId} not found` });
                continue;
            }

            // Check for duplicate (upsert logic: update if exists, else create)
            const existingResult = await Result.findOne({
                student: studentId,
                subject,
                term,
                session,
                examTitle
            });

            if (existingResult) {
                existingResult.score = score;
                existingResult.grade = grade;
                await existingResult.save();
                processedResults.push({ ...existingResult.toObject(), status: 'updated' });
            } else {
                const newResult = await Result.create({
                    student: studentId,
                    examTitle,
                    subject,
                    score,
                    grade,
                    term,
                    session,
                });
                processedResults.push({ ...newResult.toObject(), status: 'created' });
            }
        }

        res.status(201).json({
            message: `Processed ${processedResults.length} results`,
            successCount: processedResults.length,
            errorCount: errors.length,
            results: processedResults,
            errors
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all results
// @route   GET /api/results
// @access  Private
const getResults = async (req, res) => {
    try {
        const { studentId, term, session } = req.query;
        const query = {};

        if (studentId) query.student = studentId;
        if (term) query.term = term;
        if (session) query.session = session;

        const results = await Result.find(query)
            .populate('student', 'studentId')
            .sort({ createdAt: -1 });

        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get student results
// @route   GET /api/results/student/:studentId
// @access  Private
const getStudentResults = async (req, res) => {
    try {
        const results = await Result.find({ student: req.params.studentId })
            .sort({ createdAt: -1 });
        res.json(results);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createResult, createBulkResults, getResults, getStudentResults };
