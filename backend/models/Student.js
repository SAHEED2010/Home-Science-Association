const mongoose = require('mongoose');

const studentSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    studentId: { type: String, required: true, unique: true },
    class: { type: mongoose.Schema.Types.ObjectId, ref: 'Class' },
    guardian: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Parent
    dob: { type: Date },
    gender: { type: String },
    address: { type: String },
    phone: { type: String },
}, {
    timestamps: true,
});

const Student = mongoose.model('Student', studentSchema);
module.exports = Student;
