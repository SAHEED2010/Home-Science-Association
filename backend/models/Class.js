const mongoose = require('mongoose');

const classSchema = mongoose.Schema({
    name: { type: String, required: true }, // e.g., "SS1 A"
    gradeLevel: { type: String, required: true }, // e.g., "SS1"
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' }, // Form teacher
    subjects: [{ type: String }],
}, {
    timestamps: true,
});

const Class = mongoose.model('Class', classSchema);
module.exports = Class;
