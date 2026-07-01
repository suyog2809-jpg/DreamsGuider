const mongoose = require('mongoose');

// Course Schema
const CourseSchema = new mongoose.Schema({
  courseName: { type: String, required: true },
  category: { type: String, required: true },
  duration: { type: String, required: true }, // e.g. "3 Months"
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  fees: { type: Number, required: true },
  mentor: { type: String, required: true }, // Name of the mentor
  description: { type: String, required: true },
  projectsCount: { type: Number, default: 0 },
  certificationEligibility: { type: Boolean, default: true },
  internshipEligibility: { type: Boolean, default: true }
});

const Course = mongoose.models.Course || mongoose.model('Course', CourseSchema);

// Enrollment Schema
const EnrollmentSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  enrollmentDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['enrolled', 'completed', 'cancelled'], default: 'enrolled' },
  progress: { type: Number, default: 0 } // 0 to 100
});

const Enrollment = mongoose.models.Enrollment || mongoose.model('Enrollment', EnrollmentSchema);

module.exports = { Course, Enrollment };
