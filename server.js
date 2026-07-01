const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to Database (with in-memory fallback inside route files)
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Define API & Page Routes
app.use('/', require('./routes/index'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/api'));
app.use('/api/portal', require('./routes/portal'));

// 404 Route redirect to home page
app.use((req, res) => {
  res.status(404).redirect('/');
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 DreamsGuider server is active and running on http://localhost:${PORT}`);
});
