const mongoose = require('mongoose');

const syllabusSchema = mongoose.Schema({
    class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class', required: true },
    subject: { type: String, required: true },
    topics: [{
        week: Number,
        topic: String,
        description: String,
    }],
}, {
    timestamps: true,
});

const Syllabus = mongoose.model('Syllabus', syllabusSchema);
module.exports = Syllabus;
