const mongoose = require('mongoose');

const teacherSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    employeeId: { type: String, required: true, unique: true },
    subjects: [{ type: String }],
    qualification: { type: String },
    phone: { type: String },
    address: { type: String },
}, {
    timestamps: true,
});

const Teacher = mongoose.model('Teacher', teacherSchema);
module.exports = Teacher;
