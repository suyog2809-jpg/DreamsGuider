const mongoose = require('mongoose');

// Internship Schema
const InternshipSchema = new mongoose.Schema({
  domain: { type: String, required: true },
  duration: { type: String, required: true }, // e.g. "6 Months"
  stipend: { type: String, required: true }, // e.g. "Performance-based / Rs. 5000"
  eligibility: { type: String, required: true },
  description: { type: String, required: true }
});

const Internship = mongoose.models.Internship || mongoose.model('Internship', InternshipSchema);

// Application Schema
const ApplicationSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  internship: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship', required: true },
  status: { type: String, enum: ['applied', 'under review', 'interview scheduled', 'accepted', 'rejected'], default: 'applied' },
  interviewDate: { type: Date },
  applicationDate: { type: Date, default: Date.now }
});

const Application = mongoose.models.Application || mongoose.model('Application', ApplicationSchema);

module.exports = { Internship, Application };
