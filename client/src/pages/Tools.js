import React, { useEffect, useState } from 'react';
import { toolsAPI } from '../services/api';
import ResourceCard from '../components/ResourceCard';
import './ResourcePage.css';

const Tools = () => {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchTools();
  }, []);

  const fetchTools = async () => {
    try {
      const response = await toolsAPI.getAll();
      setTools(response.data);
    } catch (error) {
      console.error('Error fetching tools:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUsage = async (id) => {
    try {
      await toolsAPI.recordUsage(id, 'current-user');
      fetchTools(); // Refresh to get updated stats
    } catch (error) {
      console.error('Error recording usage:', error);
    }
  };

  const filteredTools = tools.filter(tool =>
    tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (tool.tags && tool.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  if (loading) {
    return <div className="loading">Loading tools...</div>;
  }

  return (
    <div className="resource-page">
      <div className="page-header">
        <h1>AI Tools</h1>
        <p>Discover and use AI tools available in the hub</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search tools by name, description, or tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="resources-grid">
        {filteredTools.length === 0 ? (
          <div className="no-results">No tools found matching your search.</div>
        ) : (
          filteredTools.map(tool => (
            <ResourceCard
              key={tool.id}
              resource={tool}
              type="tool"
              onUse={() => handleUsage(tool.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Tools;

