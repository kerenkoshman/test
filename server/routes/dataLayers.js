const express = require('express');
const router = express.Router();
const DataLayer = require('../models/DataLayer');

// Get all data layers
router.get('/', (req, res) => {
  try {
    const dataLayers = DataLayer.getAll();
    res.json(dataLayers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get data layer by ID
router.get('/:id', (req, res) => {
  try {
    const dataLayer = DataLayer.getById(req.params.id);
    if (!dataLayer) {
      return res.status(404).json({ error: 'Data layer not found' });
    }
    res.json(dataLayer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new data layer
router.post('/', (req, res) => {
  try {
    const dataLayer = DataLayer.create(req.body);
    res.status(201).json(dataLayer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update data layer
router.put('/:id', (req, res) => {
  try {
    const dataLayer = DataLayer.update(req.params.id, req.body);
    if (!dataLayer) {
      return res.status(404).json({ error: 'Data layer not found' });
    }
    res.json(dataLayer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete data layer
router.delete('/:id', (req, res) => {
  try {
    const deleted = DataLayer.delete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Data layer not found' });
    }
    res.json({ message: 'Data layer deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Record usage
router.post('/:id/usage', (req, res) => {
  try {
    const userId = req.body.userId || 'anonymous';
    const dataLayer = DataLayer.recordUsage(req.params.id, userId);
    if (!dataLayer) {
      return res.status(404).json({ error: 'Data layer not found' });
    }
    res.json(dataLayer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

