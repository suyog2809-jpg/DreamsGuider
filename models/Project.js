const mongoose = require('mongoose');

// Project Schema
const ProjectSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  projectName: { type: String, required: true },
  githubLink: { type: String, required: true },
  description: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['submitted', 'approved', 'rejected'], default: 'submitted' }
});

const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema);

// Certificate Schema
const CertificateSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  certificateId: { type: String, required: true, unique: true }, // e.g. "DG-HTML-12345"
  issueDate: { type: Date, default: Date.now },
  verificationUrl: { type: String }
});

const Certificate = mongoose.models.Certificate || mongoose.model('Certificate', CertificateSchema);

// Placement Schema
const PlacementSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  company: { type: String, required: true },
  package: { type: String, required: true }, // e.g. "6.5 LPA"
  joiningDate: { type: Date, required: true }
});

const Placement = mongoose.models.Placement || mongoose.model('Placement', PlacementSchema);

// Testimonial Schema
const TestimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true }, // e.g. "Software Intern at Google"
  content: { type: String, required: true },
  rating: { type: Number, default: 5 },
  avatar: { type: String }
});

const Testimonial = mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);

module.exports = { Project, Certificate, Placement, Testimonial };
