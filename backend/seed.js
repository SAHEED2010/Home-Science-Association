const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Student = require('./models/Student');
const Teacher = require('./models/Teacher');
const Class = require('./models/Class');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const importData = async () => {
    try {
        await User.deleteMany();
        await Student.deleteMany();
        await Teacher.deleteMany();
        await Class.deleteMany();

        const users = [
            {
                name: 'Admin User',
                email: 'admin@hsa.edu.ng',
                password: 'password123',
                role: 'admin',
                branch: 'Main',
            },
            {
                name: 'Mrs. Okonkwo',
                email: 'teacher@hsa.edu.ng',
                password: 'password123',
                role: 'teacher',
                branch: 'Main',
            },
            {
                name: 'Chinedu Okafor',
                email: 'student@hsa.edu.ng',
                password: 'password123',
                role: 'student',
                branch: 'Main',
            },
            {
                name: 'Mr. Okafor',
                email: 'parent@hsa.edu.ng',
                password: 'password123',
                role: 'parent',
                branch: 'Main',
            },
        ];

        // Create users individually to trigger pre-save hook for password hashing
        const createdUsers = [];
        for (const user of users) {
            const createdUser = await User.create(user);
            createdUsers.push(createdUser);
        }

        const adminUser = createdUsers[0]._id;
        const teacherUser = createdUsers[1]._id;
        const studentUser = createdUsers[2]._id;
        const parentUser = createdUsers[3]._id;

        console.log('Users Imported!');

        const teacher = await Teacher.create({
            user: teacherUser,
            employeeId: 'T001',
            subjects: ['Mathematics', 'Physics'],
            qualification: 'B.Ed',
            phone: '08012345678',
        });

        console.log('Teacher Imported!');

        const newClass = await Class.create({
            name: 'SS2 Science',
            gradeLevel: 'SS2',
            teacher: teacher._id,
            subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology'],
        });

        console.log('Class Imported!');

        await Student.create({
            user: studentUser,
            studentId: 'HSA/2023/001',
            class: newClass._id,
            guardian: parentUser,
            gender: 'Male',
            phone: '08087654321',
        });

        console.log('Student Imported!');

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

importData();
