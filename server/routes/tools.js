const express = require('express');
const router = express.Router();
const Tool = require('../models/Tool');

// Get all tools
router.get('/', (req, res) => {
  try {
    const tools = Tool.getAll();
    res.json(tools);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get tool by ID
router.get('/:id', (req, res) => {
  try {
    const tool = Tool.getById(req.params.id);
    if (!tool) {
      return res.status(404).json({ error: 'Tool not found' });
    }
    res.json(tool);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new tool
router.post('/', (req, res) => {
  try {
    const tool = Tool.create(req.body);
    res.status(201).json(tool);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update tool
router.put('/:id', (req, res) => {
  try {
    const tool = Tool.update(req.params.id, req.body);
    if (!tool) {
      return res.status(404).json({ error: 'Tool not found' });
    }
    res.json(tool);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete tool
router.delete('/:id', (req, res) => {
  try {
    const deleted = Tool.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Tool not found' });
    }
    res.json({ message: 'Tool deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Record usage
router.post('/:id/usage', (req, res) => {
  try {
    const userId = req.body.userId || 'anonymous';
    const tool = Tool.recordUsage(req.params.id, userId);
    if (!tool) {
      return res.status(404).json({ error: 'Tool not found' });
    }
    res.json(tool);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

