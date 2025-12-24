import React from 'react';
import './ResourceCard.css';

const ResourceCard = ({ resource, type, onUse }) => {
  const getIcon = () => {
    switch (type) {
      case 'tool':
        return '🛠️';
      case 'agent':
        return '🤖';
      case 'dataLayer':
        return '📊';
      default:
        return '📦';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const getCategoryColor = (category) => {
    const categoryMap = {
      'cx': 'var(--category-cx)',
      'consulting': 'var(--category-consulting)',
      'legal': 'var(--category-legal)',
      'marketing': 'var(--category-marketing)',
      'cs': 'var(--category-cs)',
      'automation': 'var(--monday-purple)',
      'analysis': 'var(--monday-purple-light)',
      'general': 'var(--monday-gray-500)'
    };
    return categoryMap[category?.toLowerCase()] || 'var(--monday-gray-500)';
  };

  const getStatusColor = (status) => {
    if (!status) return null;
    const statusLower = status.toLowerCase();
    if (statusLower === 'testing') return 'var(--status-testing)';
    if (statusLower === 'deployed') return 'var(--status-deployed)';
    if (statusLower === 'stuck') return 'var(--status-stuck)';
    if (statusLower === 'coming soon') return 'var(--monday-purple-light)';
    return 'var(--monday-gray-400)';
  };

  return (
    <div className="resource-card">
      <div className="resource-header">
        <div className="resource-icon">{getIcon()}</div>
        <div className="resource-title-section">
          <div className="resource-title-row">
            <h3>{resource.name}</h3>
            {resource.status && (
              <span 
                className="resource-status"
                style={{ backgroundColor: getStatusColor(resource.status) }}
              >
                {resource.status}
              </span>
            )}
          </div>
          <div className="resource-meta-row">
            {resource.category && (
              <span 
                className="resource-category"
                style={{ backgroundColor: getCategoryColor(resource.category) }}
              >
                {resource.category.toUpperCase()}
              </span>
            )}
            {resource.version && (
              <span className="resource-version">v{resource.version}</span>
            )}
          </div>
        </div>
      </div>

      <p className="resource-description">{resource.description || 'No description available'}</p>

      {resource.benefits && (
        <div className="resource-benefits">
          <span className="benefits-label">✨ Benefits:</span>
          <span className="benefits-text">{resource.benefits}</span>
        </div>
      )}

      {resource.integration && (
        <div className="resource-integration">
          <span className="integration-label">🔗 Integration:</span>
          <span className="integration-text">{resource.integration}</span>
        </div>
      )}

      {resource.tags && resource.tags.length > 0 && (
        <div className="resource-tags">
          {resource.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      )}

      <div className="resource-stats">
        {resource.rating && (
          <div className="stat-item">
            <span className="stat-icon">⭐</span>
            <div className="stat-content">
              <span className="stat-label">Rating</span>
              <span className="stat-value">{resource.rating}</span>
            </div>
          </div>
        )}
        <div className="stat-item">
          <span className="stat-icon">📊</span>
          <div className="stat-content">
            <span className="stat-label">Usage</span>
            <span className="stat-value">{resource.usageCount || 0}</span>
          </div>
        </div>
        <div className="stat-item">
          <span className="stat-icon">👥</span>
          <div className="stat-content">
            <span className="stat-label">Adoption</span>
            <span className="stat-value">{resource.adoptionRate || 0} users</span>
          </div>
        </div>
      </div>

      <div className="resource-footer">
        <div className="resource-meta">
          <small>Created: {formatDate(resource.createdAt)}</small>
          {resource.createdBy && <small>By: {resource.createdBy}</small>}
        </div>
        <button onClick={onUse} className="use-button">
          Use Now
        </button>
      </div>

      {type === 'tool' && resource.url && (
        <a href={resource.url} target="_blank" rel="noopener noreferrer" className="resource-link">
          <span>View Tool</span>
          <span>→</span>
        </a>
      )}

      {type === 'agent' && resource.fileUrl && (
        <a href={resource.fileUrl} target="_blank" rel="noopener noreferrer" className="resource-link">
          <span>Download Agent</span>
          <span>→</span>
        </a>
      )}
    </div>
  );
};

export default ResourceCard;

