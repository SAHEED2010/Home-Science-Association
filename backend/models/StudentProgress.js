const mongoose = require('mongoose');

const studentProgressSchema = mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    completedResources: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Resource' }],
    quizScores: [{
        quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
        score: Number,
    }],
}, {
    timestamps: true,
});

const StudentProgress = mongoose.model('StudentProgress', studentProgressSchema);
module.exports = StudentProgress;
