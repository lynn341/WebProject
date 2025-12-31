const express = require('express');
const auth = require('../middleware/auth');
const Class = require('../models/Class');
const router = express.Router();

// GET all classes (public)
router.get('/', async (req, res) => {
  const classes = await Class.getAll();
  res.json(classes);
});

// POST new class (admin only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  const { name, description, schedule, capacity } = req.body;
  await Class.create(name, description, schedule, capacity);
  res.status(201).json({ message: 'Class created' });
});

// Add PUT (update) and DELETE routes similarly.
module.exports = router;