const mongoose = require('mongoose');

// User Schema
const UserSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  password: { type: String, required: true }, // Encrypted in real world
  role: { type: String, enum: ['student', 'mentor', 'admin'], default: 'student' },
  address: { type: String },
  education: { type: String },
  resumeUrl: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);

// Student Schema (links to User)
const StudentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  college: { type: String, required: true },
  course: { type: String, required: true },
  semester: { type: String },
  skills: [{ type: String }],
  githubProfile: { type: String }
});

const Student = mongoose.models.Student || mongoose.model('Student', StudentSchema);

// Mentor Schema (links to User if user, or stand alone)
const MentorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  domain: { type: String, required: true },
  experience: { type: String, required: true }, // e.g. "5+ Years"
  avatar: { type: String }
});

const Mentor = mongoose.models.Mentor || mongoose.model('Mentor', MentorSchema);

module.exports = { User, Student, Mentor };
