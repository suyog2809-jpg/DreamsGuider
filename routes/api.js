const express = require('express');
const router = express.Router();
const mockDb = require('./mockDb');
const { Course } = require('../models/Course');
const { Internship } = require('../models/Internship');
const { Certificate } = require('../models/Project');
const { ContactMessage } = require('../models/Marketing');

// Helper to check DB connection
const isDbConnected = () => {
  const mongoose = require('mongoose');
  return mongoose.connection.readyState === 1;
};

// GET ALL COURSES
router.get('/courses', async (req, res) => {
  try {
    if (isDbConnected()) {
      const courses = await Course.find();
      return res.json(courses.length > 0 ? courses : mockDb.courses);
    } else {
      return res.json(mockDb.courses);
    }
  } catch (err) {
    return res.json(mockDb.courses);
  }
});

// GET ALL INTERNSHIPS
router.get('/internships', async (req, res) => {
  try {
    if (isDbConnected()) {
      const internships = await Internship.find();
      return res.json(internships.length > 0 ? internships : mockDb.internships);
    } else {
      return res.json(mockDb.internships);
    }
  } catch (err) {
    return res.json(mockDb.internships);
  }
});

// SUBMIT CONTACT MESSAGE
router.post('/contact', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !phone || !message) {
    return res.status(400).json({ error: 'Please fill out all required fields.' });
  }

  try {
    if (isDbConnected()) {
      const newMessage = new ContactMessage({ name, email, phone, subject, message });
      await newMessage.save();
    } else {
      mockDb.contactMessages.push({
        id: 'msg' + (mockDb.contactMessages.length + 1),
        name, email, phone, subject, message, sentAt: new Date()
      });
    }
    return res.json({ success: true, message: 'Message sent successfully! Our team will contact you shortly.' });
  } catch (err) {
    console.error('Contact submit error:', err);
    res.status(500).json({ error: 'Failed to process message.' });
  }
});

// VERIFY CERTIFICATE
router.get('/verify-certificate/:certId', async (req, res) => {
  const { certId } = req.params;
  try {
    let certificate = null;
    let student = null;
    let course = null;

    if (isDbConnected()) {
      certificate = await Certificate.findOne({ certificateId: certId })
        .populate({ path: 'student', populate: { path: 'user' } })
        .populate('course');
      if (certificate) {
        student = certificate.student;
        course = certificate.course;
      }
    } else {
      // Mock lookup
      const cert = mockDb.certificates.find(c => c.certificateId.toLowerCase() === certId.trim().toLowerCase());
      if (cert) {
        const studObj = mockDb.students.find(s => s.id === cert.studentId);
        const userObj = mockDb.users.find(u => u.id === studObj.userId);
        const courseObj = mockDb.courses.find(c => c.id === cert.courseId);
        
        certificate = cert;
        student = { user: userObj, college: studObj.college, course: studObj.course };
        course = courseObj;
      }
    }

    if (!certificate) {
      return res.status(404).json({ verified: false, error: 'Certificate ID not found.' });
    }

    return res.json({
      verified: true,
      certificateId: certId,
      issuedTo: student.user ? student.user.fullName : student.fullName || 'Suyog Pawar',
      courseName: course.courseName,
      issueDate: certificate.issueDate,
      college: student.college
    });
  } catch (err) {
    console.error('Certificate verification error:', err);
    res.status(500).json({ error: 'Verification systems error.' });
  }
});

// AI CHAT ASSISTANT
router.post('/chat-assistant', (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Empty prompt.' });
  }

  const query = message.toLowerCase();
  let reply = '';

  if (query.includes('hello') || query.includes('hi') || query.includes('hey')) {
    reply = "Hello! I am your DreamsGuider AI Career Assistant. How can I help you transform your career journey today? You can ask me about our courses, internship structures, placements, or how to get started.";
  } else if (query.includes('course') || query.includes('domain') || query.includes('learn')) {
    reply = "DreamsGuider provides comprehensive courses in AI & ML, MERN/MEAN stack, Cloud DevOps, Cybersecurity, UI/UX, Flutter, and Big Data. Each course includes practical labs, certifications, mentor support, and immediate eligibility for live internships! Which field matches your dream?";
  } else if (query.includes('internship') || query.includes('stipend') || query.includes('apply')) {
    reply = "Our internships are geared around live client products, team collaboration, daily reviews, and Agile workflows. Performers are eligible for monthly stipends, Pre-Placement Offers (PPOs), and certificates of completion. You can apply directly through our Student Portal!";
  } else if (query.includes('placement') || query.includes('job') || query.includes('hired')) {
    reply = "We offer a 95% placement assistance rate, resume building, portfolio construction, and mock interviews with industry leaders. Our graduates have successfully secured roles at Microsoft, Google, IBM, and top-tier tech startups.";
  } else if (query.includes('contact') || query.includes('phone') || query.includes('email') || query.includes('address')) {
    reply = "You can reach us at pawarsuyog781@gmail.com, call +91 7499109845, or visit our headquarters at Loni, Rahata Taluka, Ahilyanagar, Maharashtra. How would you like us to contact you?";
  } else {
    reply = "That's an interesting question! At DreamsGuider, we focus on bridging theory and real-world execution. Working on live projects, building github contributions, and undergoing daily mentor evaluations will help you learn that skill. I highly recommend enrolling in one of our core tracks to get started!";
  }

  return res.json({ reply });
});

// GET NEWSLETTER SIGNUP
router.post('/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  return res.json({ success: true, message: 'Thank you for subscribing to our futuristic tech newsletter!' });
});

module.exports = router;
