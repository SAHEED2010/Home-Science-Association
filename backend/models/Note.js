const mongoose = require('mongoose');

const noteSchema = mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String },
    fileUrl: { type: String }, // PDF or image
    class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
    teacher: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' },
}, {
    timestamps: true,
});

const Note = mongoose.model('Note', noteSchema);
module.exports = Note;
