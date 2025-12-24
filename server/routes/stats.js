const express = require('express');
const router = express.Router();
const Tool = require('../models/Tool');
const Agent = require('../models/Agent');
const DataLayer = require('../models/DataLayer');

// Get overall statistics
router.get('/', (req, res) => {
  try {
    const tools = Tool.getAll();
    const agents = Agent.getAll();
    const dataLayers = DataLayer.getAll();

    const stats = {
      totalTools: tools.length,
      totalAgents: agents.length,
      totalDataLayers: dataLayers.length,
      totalUsage: {
        tools: tools.reduce((sum, t) => sum + (t.usageCount || 0), 0),
        agents: agents.reduce((sum, a) => sum + (a.usageCount || 0), 0),
        dataLayers: dataLayers.reduce((sum, d) => sum + (d.usageCount || 0), 0)
      },
      totalAdoption: {
        tools: tools.reduce((sum, t) => sum + (t.adoptionRate || 0), 0),
        agents: agents.reduce((sum, a) => sum + (a.adoptionRate || 0), 0),
        dataLayers: dataLayers.reduce((sum, d) => sum + (d.adoptionRate || 0), 0)
      },
      topTools: tools
        .sort((a, b) => (b.usageCount || 0) - (a.usageCount || 0))
        .slice(0, 5)
        .map(t => ({ id: t.id, name: t.name, usageCount: t.usageCount || 0 })),
      topAgents: agents
        .sort((a, b) => (b.usageCount || 0) - (a.usageCount || 0))
        .slice(0, 5)
        .map(a => ({ id: a.id, name: a.name, usageCount: a.usageCount || 0 }))
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

