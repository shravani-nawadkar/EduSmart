
const express = require('express');
const mongoose = require('mongoose');
const Student = require('./Student');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Home Page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Register Page
app.get('/register', (req, res) => {
    res.sendFile(__dirname + '/register.html');
});

// Register Student
app.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(400).json({
                message: 'Email already registered'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newStudent = new Student({
            name,
            email,
            password: hashedPassword
        });

        await newStudent.save();

        res.status(201).json({
            message: 'Registration Successful!'
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            message: 'Registration Failed'
        });
    }
});

// Login Student
app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        const student = await Student.findOne({ email });
        console.log("Entered Email:", email);
        console.log("Student Found:", student);

        if (!student) {
            return res.status(404).send('Student not found');
        }

        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).send('Invalid password');
        }

        res.redirect('/dashboard.html');

    } catch (error) {
        console.log(error);
        res.status(500).send('Login Failed');
    }
});

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/EduSmart')
.then(() => {
    console.log('MongoDB Connected Successfully!');
})
.catch((err) => {
    console.log('MongoDB Connection Error:', err);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

