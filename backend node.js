// Save as app.js
const express = require('express');
const multer = require('multer');
const bodyParser = require('body-parser');
const path = require('path');
const app = express();

const upload = multer({ dest: 'uploads/' });

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

let users = {};

// Register
app.post('/register', (req, res) => {
    const { email, password } = req.body;
    if(users[email]) {
        res.status(400).send({ message: 'User already exists' });
    } else {
        users[email] = password;
        res.send({ message: 'Registration successful' });
    }
});

// Login
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    if(users[email] && users[email] === password) {
        res.send({ message: 'Login successful' });
    } else {
        res.status(400).send({ message: 'Invalid credentials' });
    }
});

// Resume Upload
app.post('/upload', upload.single('resumeFile'), (req, res) => {
    if(!req.file) {
        return res.status(400).send({ message: 'No file uploaded' });
    }
    res.send({ message: 'File uploaded', filename: req.file.filename });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
