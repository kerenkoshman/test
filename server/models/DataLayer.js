const Database = require('./database');
const { v4: uuidv4 } = require('uuid');

class DataLayer {
  constructor() {
    this.db = new Database('dataLayers');
  }

  getAll() {
    return this.db.findAll();
  }

  getById(id) {
    return this.db.findById(id);
  }

  create(data) {
    const dataLayer = {
      id: uuidv4(),
      name: data.name,
      description: data.description,
      category: data.category || 'general',
      dataType: data.dataType || 'structured',
      schema: data.schema || {},
      endpoint: data.endpoint || '',
      accessLevel: data.accessLevel || 'public',
      tags: data.tags || [],
      usageCount: 0,
      adoptionRate: 0,
      users: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      createdBy: data.createdBy || 'system'
    };
    return this.db.create(dataLayer);
  }

  update(id, data) {
    return this.db.update(id, data);
  }

  delete(id) {
    return this.db.delete(id);
  }

  recordUsage(id, userId) {
    const dataLayer = this.db.incrementUsage(id);
    if (dataLayer && userId) {
      if (!dataLayer.users.includes(userId)) {
        dataLayer.users.push(userId);
        dataLayer.adoptionRate = dataLayer.users.length;
        this.db.update(id, { users: dataLayer.users, adoptionRate: dataLayer.adoptionRate });
      }
    }
    return dataLayer;
  }
}

module.exports = new DataLayer();

