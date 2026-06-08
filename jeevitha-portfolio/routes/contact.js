const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');

// In-memory storage fallback when MongoDB is unavailable
const messages = [];

let Contact;
try { Contact = require('../models/Contact'); } catch(e) {}

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: 'Too many messages sent. Please try again after 15 minutes.' }
});

// POST /api/contact
router.post('/', contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    // Validation
    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }
    if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }
    if (message.length < 10) {
      return res.status(400).json({ success: false, message: 'Message must be at least 10 characters.' });
    }

    const msgData = { name, email, subject, message, ip: req.ip, createdAt: new Date() };

    // Save to MongoDB if available
    if (Contact) {
      try {
        await Contact.create(msgData);
      } catch(dbErr) {
        console.log('DB save skipped:', dbErr.message);
        messages.push(msgData);
      }
    } else {
      messages.push(msgData);
    }

    console.log(`📩 New message from: ${name} <${email}> | Subject: ${subject}`);

    res.status(201).json({
      success: true,
      message: `Thank you ${name}! Your message has been received. I'll get back to you soon.`
    });
  } catch (error) {
    console.error('Contact error:', error);
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again.' });
  }
});

// GET /api/contact (admin view - simple auth)
router.get('/', async (req, res) => {
  const key = req.headers['x-admin-key'];
  if (key !== (process.env.ADMIN_KEY || 'jeevitha-admin-2025')) {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
  }
  try {
    let msgs = Contact ? await Contact.find().sort({ createdAt: -1 }) : messages;
    res.json({ success: true, count: msgs.length, data: msgs });
  } catch(e) {
    res.json({ success: true, count: messages.length, data: messages });
  }
});

module.exports = router;
