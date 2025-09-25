const mongoose = require('mongoose');

const CATEGORIES = ['work', 'personal', 'other'];

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  date: { type: Date, required: true },
  category: { type: String, enum: CATEGORIES, required: true }
}, { timestamps: true });

module.exports = {
  Event: mongoose.model('Event', eventSchema),
  CATEGORIES
};
