const Database = require('./database');
const { v4: uuidv4 } = require('uuid');

class Agent {
  constructor() {
    this.db = new Database('agents');
  }

  getAll() {
    return this.db.findAll();
  }

  getById(id) {
    return this.db.findById(id);
  }

  create(data) {
    const agent = {
      id: uuidv4(),
      name: data.name,
      description: data.description,
      category: data.category || 'general',
      version: data.version || '1.0.0',
      fileUrl: data.fileUrl || '',
      fileName: data.fileName || '',
      configuration: data.configuration || {},
      capabilities: data.capabilities || [],
      tags: data.tags || [],
      usageCount: 0,
      adoptionRate: 0,
      users: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: data.createdBy || 'system',
      isPublic: data.isPublic !== undefined ? data.isPublic : true
    };
    return this.db.create(agent);
  }

  update(id, data) {
    return this.db.update(id, data);
  }

  delete(id) {
    return this.db.delete(id);
  }

  recordUsage(id, userId) {
    const agent = this.db.incrementUsage(id);
    if (agent && userId) {
      if (!agent.users.includes(userId)) {
        agent.users.push(userId);
        agent.adoptionRate = agent.users.length;
        this.db.update(id, { users: agent.users, adoptionRate: agent.adoptionRate });
      }
    }
    return agent;
  }
}

module.exports = new Agent();

