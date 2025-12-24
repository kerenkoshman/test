const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

class Database {
  constructor(fileName) {
    this.filePath = path.join(DATA_DIR, `${fileName}.json`);
    this.ensureFileExists();
  }

  ensureFileExists() {
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify([], null, 2));
    }
  }

  read() {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      console.error(`Error reading ${this.filePath}:`, error);
      return [];
    }
  }

  write(data) {
    try {
      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
      return true;
    } catch (error) {
      console.error(`Error writing ${this.filePath}:`, error);
      return false;
    }
  }

  findAll() {
    return this.read();
  }

  findById(id) {
    const items = this.read();
    return items.find(item => item.id === id);
  }

  create(item) {
    const items = this.read();
    items.push(item);
    this.write(items);
    return item;
  }

  update(id, updates) {
    const items = this.read();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updates, updatedAt: new Date().toISOString() };
      this.write(items);
      return items[index];
    }
    return null;
  }

  delete(id) {
    const items = this.read();
    const filtered = items.filter(item => item.id !== id);
    this.write(filtered);
    return filtered.length < items.length;
  }

  incrementUsage(id) {
    const items = this.read();
    const index = items.findIndex(item => item.id === id);
    if (index !== -1) {
      items[index].usageCount = (items[index].usageCount || 0) + 1;
      items[index].lastUsedAt = new Date().toISOString();
      this.write(items);
      return items[index];
    }
    return null;
  }
}

module.exports = Database;

