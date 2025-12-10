const mongoose = require('mongoose');

const resourceSchema = mongoose.Schema({
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    title: { type: String, required: true },
    type: { type: String, enum: ['video', 'pdf', 'link'], required: true },
    url: { type: String, required: true }, // File path or external link
}, {
    timestamps: true,
});

const Resource = mongoose.model('Resource', resourceSchema);
module.exports = Resource;
