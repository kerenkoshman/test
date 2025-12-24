const Database = require('./database');
const { v4: uuidv4 } = require('uuid');

class Tool {
  constructor() {
    this.db = new Database('tools');
  }

  getAll() {
    return this.db.findAll();
  }

  getById(id) {
    return this.db.findById(id);
  }

  create(data) {
    const tool = {
      id: uuidv4(),
      name: data.name,
      description: data.description,
      category: data.category || 'general',
      url: data.url,
      documentation: data.documentation || '',
      tags: data.tags || [],
      usageCount: 0,
      adoptionRate: 0,
      users: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: data.createdBy || 'system'
    };
    return this.db.create(tool);
  }

  update(id, data) {
    return this.db.update(id, data);
  }

  delete(id) {
    return this.db.delete(id);
  }

  recordUsage(id, userId) {
    const tool = this.db.incrementUsage(id);
    if (tool && userId) {
      if (!tool.users.includes(userId)) {
        tool.users.push(userId);
        tool.adoptionRate = tool.users.length;
        this.db.update(id, { users: tool.users, adoptionRate: tool.adoptionRate });
      }
    }
    return tool;
  }
}

module.exports = new Tool();

