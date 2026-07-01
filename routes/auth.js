const express = require('express');
const router = express.Router();
const mockDb = require('./mockDb');
const { User, Student } = require('../models/User');

// Middleware to check database connection status
const isDbConnected = () => {
  const mongoose = require('mongoose');
  return mongoose.connection.readyState === 1;
};

// SIGNUP ROUTE
router.post('/signup', async (req, res) => {
  const { fullName, email, mobile, password, college, course, semester, skills } = req.body;

  if (!fullName || !email || !mobile || !password || !college || !course) {
    return res.status(400).json({ error: 'Please provide all required fields.' });
  }

  try {
    if (isDbConnected()) {
      // Database check
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return res.status(400).json({ error: 'User already exists with this email.' });
      }

      // Create Mongoose Document
      const newUser = new User({ fullName, email, mobile, password, role: 'student' });
      await newUser.save();

      const skillsArray = skills ? skills.split(',').map(s => s.trim()) : [];
      const newStudent = new Student({
        user: newUser._id,
        college,
        course,
        semester: semester || '1st Sem',
        skills: skillsArray
      });
      await newStudent.save();

      return res.status(201).json({
        message: 'Account created successfully.',
        user: { id: newUser._id, fullName, email, mobile, role: 'student' }
      });
    } else {
      // Fallback In-Memory Db
      const exists = mockDb.users.some(u => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        return res.status(400).json({ error: 'User already exists with this email.' });
      }

      const userId = 'u' + (mockDb.users.length + 1);
      const studentId = 's' + (mockDb.students.length + 1);
      const skillsArray = skills ? skills.split(',').map(s => s.trim()) : [];

      const newUser = { id: userId, fullName, email, mobile, password, role: 'student', address: '', education: '', resumeUrl: '#' };
      const newStudent = { id: studentId, userId, college, course, semester: semester || '1st Sem', skills: skillsArray };

      mockDb.users.push(newUser);
      mockDb.students.push(newStudent);

      return res.status(201).json({
        message: 'Account created successfully (Mock mode).',
        user: { id: userId, fullName, email, mobile, role: 'student' }
      });
    }
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal server error occurred.' });
  }
});

// LOGIN ROUTE
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Please provide email and password.' });
  }

  try {
    if (isDbConnected()) {
      const user = await User.findOne({ email });
      if (!user || user.password !== password) {
        return res.status(400).json({ error: 'Invalid email or password.' });
      }

      return res.json({
        message: 'Login successful.',
        user: { id: user._id, fullName: user.fullName, email: user.email, mobile: user.mobile, role: user.role }
      });
    } else {
      const user = mockDb.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (!user) {
        return res.status(400).json({ error: 'Invalid email or password.' });
      }

      return res.json({
        message: 'Login successful (Mock mode).',
        user: { id: user.id, fullName: user.fullName, email: user.email, mobile: user.mobile, role: user.role }
      });
    }
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ error: 'Internal server error occurred.' });
  }
});

module.exports = router;
