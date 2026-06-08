require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB (optional - graceful fallback)
connectDB();

// Security & middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.use('/api', require('./routes/api'));
app.use('/api/contact', require('./routes/contact'));

// Visitor tracking middleware
app.use((req, res, next) => {
  if (!req.path.startsWith('/api') && !req.path.includes('.')) {
    console.log(`👁️  Visit: ${req.path} | ${req.ip} | ${new Date().toLocaleString()}`);
  }
  next();
});

// Serve frontend for all non-API routes (SPA support)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`\n🚀 Jeevitha Portfolio Server running!`);
  console.log(`🌐 Open: http://localhost:${PORT}`);
  console.log(`📡 API:  http://localhost:${PORT}/api/portfolio`);
  console.log(`─────────────────────────────────────\n`);
});

module.exports = app;
