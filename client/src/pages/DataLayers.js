import React, { useEffect, useState } from 'react';
import { dataLayersAPI } from '../services/api';
import ResourceCard from '../components/ResourceCard';
import './ResourcePage.css';

const DataLayers = () => {
  const [dataLayers, setDataLayers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchDataLayers();
  }, []);

  const fetchDataLayers = async () => {
    try {
      const response = await dataLayersAPI.getAll();
      setDataLayers(response.data);
    } catch (error) {
      console.error('Error fetching data layers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUsage = async (id) => {
    try {
      await dataLayersAPI.recordUsage(id, 'current-user');
      fetchDataLayers(); // Refresh to get updated stats
    } catch (error) {
      console.error('Error recording usage:', error);
    }
  };

  const filteredDataLayers = dataLayers.filter(layer =>
    layer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    layer.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (layer.tags && layer.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  if (loading) {
    return <div className="loading">Loading data layers...</div>;
  }

  return (
    <div className="resource-page">
      <div className="page-header">
        <h1>AI Data Layers</h1>
        <p>Access and manage AI data layers</p>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search data layers by name, description, or tags..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="resources-grid">
        {filteredDataLayers.length === 0 ? (
          <div className="no-results">No data layers found matching your search.</div>
        ) : (
          filteredDataLayers.map(layer => (
            <ResourceCard
              key={layer.id}
              resource={layer}
              type="dataLayer"
              onUse={() => handleUsage(layer.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default DataLayers;

