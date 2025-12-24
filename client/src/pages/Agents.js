import React, { useEffect, useState } from 'react';
import { agentsAPI } from '../services/api';
import ResourceCard from '../components/ResourceCard';
import './ResourcePage.css';

const Agents = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    try {
      const response = await agentsAPI.getAll();
      setAgents(response.data);
    } catch (error) {
      console.error('Error fetching agents:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUsage = async (id) => {
    try {
      await agentsAPI.recordUsage(id, 'current-user');
      fetchAgents(); // Refresh to get updated stats
    } catch (error) {
      console.error('Error recording usage:', error);
    }
  };

  const filteredAgents = agents.filter(agent =>
    agent.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    agent.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (agent.tags && agent.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  if (loading) {
    return <div className="loading">Loading agents...</div>;
  }

  return (
    <div className="resource-page">
      <div className="page-header">
        <h1>AI Agents</h1>
        <p>Browse and use AI agents created by the team</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search agents by name, description, or tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="resources-grid">
        {filteredAgents.length === 0 ? (
          <div className="no-results">No agents found matching your search.</div>
        ) : (
          filteredAgents.map(agent => (
            <ResourceCard
              key={agent.id}
              resource={agent}
              type="agent"
              onUse={() => handleUsage(agent.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Agents;

