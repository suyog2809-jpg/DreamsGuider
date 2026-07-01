const express = require('express');
const router = express.Router();
const mockDb = require('./mockDb');

// Helper to check DB connection
const isDbConnected = () => {
  const mongoose = require('mongoose');
  return mongoose.connection.readyState === 1;
};

// GET DASHBOARD SUMMARY BASED ON USER ROLE
router.get('/dashboard-summary/:userId/:role', async (req, res) => {
  const { userId, role } = req.params;

  try {
    if (role === 'student') {
      let student = mockDb.students.find(s => s.userId === userId || s.id === userId);
      if (!student) {
        student = mockDb.students[0]; // fallback
      }
      
      const enrollments = mockDb.enrollments.filter(e => e.studentId === student.id);
      const applications = mockDb.applications.filter(a => a.studentId === student.id);
      const certificates = mockDb.certificates.filter(c => c.studentId === student.id);
      const projects = mockDb.projects.filter(p => p.studentId === student.id);
      const notifications = mockDb.notifications.filter(n => n.userId === student.userId);

      return res.json({
        profile: {
          studentId: student.id,
          college: student.college,
          courseName: student.course,
          skills: student.skills
        },
        enrollments,
        applications,
        certificates,
        projects,
        notifications
      });
    } else if (role === 'mentor') {
      // Return list of pending student projects and active student counts
      const pendingProjects = mockDb.projects.filter(p => p.status === 'submitted');
      const activeStudents = mockDb.students.length;
      return res.json({
        pendingProjects,
        activeStudents,
        totalCourses: mockDb.courses.length
      });
    } else if (role === 'admin') {
      // System wide stats
      const totalStudents = mockDb.students.length;
      const totalEnrollments = mockDb.enrollments.length;
      const totalApplications = mockDb.applications.length;
      const totalPlacements = mockDb.placements.length;
      const contactMessages = mockDb.contactMessages;

      return res.json({
        stats: {
          totalStudents,
          totalEnrollments,
          totalApplications,
          totalPlacements
        },
        contactMessages,
        usersList: mockDb.users.map(u => ({ id: u.id, name: u.fullName, email: u.email, role: u.role }))
      });
    }

    return res.status(400).json({ error: 'Invalid user role requested.' });
  } catch (err) {
    console.error('Dashboard retrieval error:', err);
    res.status(500).json({ error: 'Internal system dashboard failure.' });
  }
});

// STUDENT ENROLL IN COURSE
router.post('/enroll', (req, res) => {
  const { studentId, courseId } = req.body;
  if (!studentId || !courseId) {
    return res.status(400).json({ error: 'Missing student or course identities.' });
  }

  const alreadyEnrolled = mockDb.enrollments.some(e => e.studentId === studentId && e.courseId === courseId);
  if (alreadyEnrolled) {
    return res.status(400).json({ error: 'You are already enrolled in this course.' });
  }

  const enrollmentId = 'e' + (mockDb.enrollments.length + 1);
  const newEnrollment = {
    id: enrollmentId,
    studentId,
    courseId,
    enrollmentDate: new Date(),
    status: 'enrolled',
    progress: 0
  };
  mockDb.enrollments.push(newEnrollment);

  // Add system notification
  mockDb.notifications.unshift({
    id: 'n' + (mockDb.notifications.length + 1),
    userId: mockDb.students.find(s => s.id === studentId)?.userId || 'u1',
    title: 'New Enrollment',
    message: 'Welcome to your new learning path. Get started with your labs!',
    type: 'info',
    isRead: false,
    createdAt: new Date()
  });

  return res.json({ success: true, message: 'Successfully enrolled in course!', enrollment: newEnrollment });
});

// STUDENT APPLY FOR INTERNSHIP
router.post('/apply-internship', (req, res) => {
  const { studentId, internshipId } = req.body;
  if (!studentId || !internshipId) {
    return res.status(400).json({ error: 'Missing student or internship details.' });
  }

  const alreadyApplied = mockDb.applications.some(a => a.studentId === studentId && a.internshipId === internshipId);
  if (alreadyApplied) {
    return res.status(400).json({ error: 'You have already applied for this internship domain.' });
  }

  const applicationId = 'a' + (mockDb.applications.length + 1);
  const newApplication = {
    id: applicationId,
    studentId,
    internshipId,
    status: 'applied',
    interviewDate: null,
    applicationDate: new Date()
  };
  mockDb.applications.push(newApplication);

  // Notify admin/system
  mockDb.notifications.unshift({
    id: 'n' + (mockDb.notifications.length + 1),
    userId: mockDb.students.find(s => s.id === studentId)?.userId || 'u1',
    title: 'Internship Applied',
    message: 'Your internship application has been received and is under mentor evaluation.',
    type: 'info',
    isRead: false,
    createdAt: new Date()
  });

  return res.json({ success: true, message: 'Internship application submitted successfully!', application: newApplication });
});

// STUDENT SUBMIT PROJECT
router.post('/submit-project', (req, res) => {
  const { studentId, projectName, githubLink, description } = req.body;
  if (!studentId || !projectName || !githubLink || !description) {
    return res.status(400).json({ error: 'All project submission fields are required.' });
  }

  const projectId = 'p' + (mockDb.projects.length + 1);
  const newProject = {
    id: projectId,
    studentId,
    projectName,
    githubLink,
    description,
    status: 'submitted',
    submittedAt: new Date()
  };
  mockDb.projects.push(newProject);

  return res.json({ success: true, message: 'Project submitted successfully for Mentor evaluation!', project: newProject });
});

// MENTOR REVIEW PROJECT
router.post('/review-project', (req, res) => {
  const { projectId, status } = req.body;
  if (!projectId || !status) {
    return res.status(400).json({ error: 'Project ID and status evaluation are required.' });
  }

  const project = mockDb.projects.find(p => p.id === projectId);
  if (!project) {
    return res.status(404).json({ error: 'Project not found.' });
  }

  project.status = status; // 'approved' or 'rejected'

  // If approved, trigger progress update or certificate generation
  if (status === 'approved') {
    const student = mockDb.students.find(s => s.id === project.studentId);
    if (student) {
      // Find course enrollment and bump progress to 100% since project is approved
      const enrollment = mockDb.enrollments.find(e => e.studentId === student.id);
      if (enrollment) {
        enrollment.progress = 100;
        enrollment.status = 'completed';

        // Check if certificate already exists
        const certExists = mockDb.certificates.some(c => c.studentId === student.id && c.courseId === enrollment.courseId);
        if (!certExists) {
          const certId = 'DG-' + (enrollment.courseId === 'c2' ? 'MERN' : 'AI') + '-' + Math.floor(10000 + Math.random() * 90000);
          mockDb.certificates.push({
            id: 'cert' + (mockDb.certificates.length + 1),
            studentId: student.id,
            courseId: enrollment.courseId,
            certificateId: certId,
            issueDate: new Date(),
            verificationUrl: `/verify/${certId}`
          });

          // Add notification
          mockDb.notifications.unshift({
            id: 'n' + (mockDb.notifications.length + 1),
            userId: student.userId,
            title: 'Certificate Generated!',
            message: `Congratulations! Your project has been approved, and your certificate ${certId} is ready.`,
            type: 'success',
            isRead: false,
            createdAt: new Date()
          });
        }
      }
    }
  }

  return res.json({ success: true, message: `Project status successfully updated to ${status}.` });
});

module.exports = router;
