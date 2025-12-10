const mongoose = require('mongoose');

const quizSchema = mongoose.Schema({
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    title: { type: String, required: true },
    questions: [{
        question: String,
        options: [String],
        correctAnswer: Number, // Index of correct option
    }],
}, {
    timestamps: true,
});

const Quiz = mongoose.model('Quiz', quizSchema);
module.exports = Quiz;
