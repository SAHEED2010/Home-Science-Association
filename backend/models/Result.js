const mongoose = require('mongoose');

const resultSchema = mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    examTitle: { type: String, required: true }, // e.g., "First Term Exam"
    subject: { type: String, required: true },
    score: { type: Number, required: true },
    grade: { type: String, required: true },
    term: { type: String, required: true },
    session: { type: String, required: true }, // e.g., "2023/2024"
}, {
    timestamps: true,
});

const Result = mongoose.model('Result', resultSchema);
module.exports = Result;
