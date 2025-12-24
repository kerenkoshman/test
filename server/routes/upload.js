const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const router = express.Router();
const Agent = require('../models/Agent');

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
  fileFilter: (req, file, cb) => {
    // Accept common file types for agents
    const allowedTypes = /\.(js|py|json|yaml|yml|zip|tar|gz)$/i;
    if (allowedTypes.test(file.originalname)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Allowed: .js, .py, .json, .yaml, .yml, .zip, .tar, .gz'));
    }
  }
});

// Upload agent file
router.post('/agent', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const fileUrl = `/uploads/${req.file.filename}`;
    
    // Create agent record
    const agentData = {
      name: req.body.name || req.file.originalname,
      description: req.body.description || '',
      category: req.body.category || 'user-uploaded',
      fileUrl: fileUrl,
      fileName: req.file.originalname,
      createdBy: req.body.createdBy || 'user',
      isPublic: req.body.isPublic === 'true' || req.body.isPublic === true,
      tags: req.body.tags ? JSON.parse(req.body.tags) : [],
      capabilities: req.body.capabilities ? JSON.parse(req.body.capabilities) : []
    };

    const agent = Agent.create(agentData);
    res.status(201).json(agent);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

