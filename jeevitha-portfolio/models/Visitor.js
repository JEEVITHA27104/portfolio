const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  page: { type: String, default: '/' },
  userAgent: String,
  ip: String
}, { timestamps: true });

module.exports = mongoose.model('Visitor', visitorSchema);
