const mongoose = require('mongoose');

// ContactMessages Schema
const ContactMessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  subject: { type: String },
  message: { type: String, required: true },
  sentAt: { type: Date, default: Date.now }
});

const ContactMessage = mongoose.models.ContactMessage || mongoose.model('ContactMessage', ContactMessageSchema);

// Blog Schema
const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, required: true }, // e.g. "AI", "Cloud", "Programming"
  author: { type: String, default: "DreamsGuider Team" },
  content: { type: String, required: true },
  summary: { type: String, required: true },
  readTime: { type: String, default: "5 mins read" },
  createdAt: { type: Date, default: Date.now },
  image: { type: String }
});

const Blog = mongoose.models.Blog || mongoose.model('Blog', BlogSchema);

// Notification Schema
const NotificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional, null for all users
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['info', 'warning', 'success'], default: 'info' },
  isRead: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

const Notification = mongoose.models.Notification || mongoose.model('Notification', NotificationSchema);

// Event Schema (For event and photo gallery)
const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: Date, default: Date.now },
  imageUrl: { type: String }
});

const Event = mongoose.models.Event || mongoose.model('Event', EventSchema);

module.exports = { ContactMessage, Blog, Notification, Event };
