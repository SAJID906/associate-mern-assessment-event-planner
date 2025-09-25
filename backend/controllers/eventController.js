const { Event, CATEGORIES } = require('../models/Event');

// List events (optionally filter by category)
exports.getEvents = async (req, res) => {
  try {
    const filter = req.query.category ? { category: req.query.category } : {};
    const events = await Event.find(filter).sort({ date: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get single event
exports.getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json(event);
  } catch {
    res.status(400).json({ error: 'Invalid ID' });
  }
};

// Create
exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, category } = req.body;
    if (!title || !date) return res.status(400).json({ error: 'Title and date are required' });
    if (!CATEGORIES.includes(category)) return res.status(400).json({ error: `Category must be one of: ${CATEGORIES.join(', ')}` });

    const newEvent = await Event.create({ title, description, date, category });
    res.status(201).json(newEvent);
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
};

// Update
exports.updateEvent = async (req, res) => {
  try {
    const { title, description, date, category } = req.body;
    if (!title || !date) return res.status(400).json({ error: 'Title and date are required' });
    if (!CATEGORIES.includes(category)) return res.status(400).json({ error: `Category must be one of: ${CATEGORIES.join(', ')}` });

    const updated = await Event.findByIdAndUpdate(
      req.params.id,
      { title, description, date, category },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Event not found' });
    res.json(updated);
  } catch {
    res.status(400).json({ error: 'Invalid data or ID' });
  }
};

// Delete
exports.deleteEvent = async (req, res) => {
  try {
    const removed = await Event.findByIdAndDelete(req.params.id);
    if (!removed) return res.status(404).json({ error: 'Event not found' });
    res.json({ message: 'Deleted' });
  } catch {
    res.status(400).json({ error: 'Invalid ID' });
  }
};
