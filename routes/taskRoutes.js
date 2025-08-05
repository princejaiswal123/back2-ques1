
  const express = require('express');
const Task = require('../models/Task');
const router = express.Router()
router.post('/', async (req, res) => {
  try {
    const task = new Task(req.body);
     const savedTask = await task.save();
     res.status(201).json(savedTask);
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})
      router.get('/', async (req, res) => {
  try {
    const { status, dueDate } = req.query
      const filter = {};
     if (status) filter.status = status;
    if (dueDate) filter.dueDate = { $lte: new Date(dueDate) };
    const tasks = await Task.find(filter);
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})
router.put('/:id', async (req, res) => {
       try {
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Task not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
})
   router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Task.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Task not found' });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
module.exports = router
