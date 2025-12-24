import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { statsAPI } from '../services/api';
import './Home.css';

const Home = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await statsAPI.getStats();
        setStats(response.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to AI Hub</h1>
        <p className="subtitle">Your central platform for AI tools, agents, and data layers</p>
      </div>

      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🛠️</div>
            <div className="stat-value">{stats.totalTools}</div>
            <div className="stat-label">AI Tools</div>
            <Link to="/tools" className="stat-link">Explore →</Link>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🤖</div>
            <div className="stat-value">{stats.totalAgents}</div>
            <div className="stat-label">AI Agents</div>
            <Link to="/agents" className="stat-link">Explore →</Link>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-value">{stats.totalDataLayers}</div>
            <div className="stat-label">Data Layers</div>
            <Link to="/data-layers" className="stat-link">Explore →</Link>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-value">
              {stats.totalUsage.tools + stats.totalUsage.agents + stats.totalUsage.dataLayers}
            </div>
            <div className="stat-label">Total Usage</div>
            <Link to="/stats" className="stat-link">View Details →</Link>
          </div>
        </div>
      )}

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <Link to="/upload" className="action-card">
            <div className="action-icon">📤</div>
            <h3>Upload Agent</h3>
            <p>Share your AI agent with the team</p>
          </Link>

          <Link to="/academy" className="action-card">
            <div className="action-icon">🎓</div>
            <h3>Academy</h3>
            <p>Learn policies and how to build agents</p>
          </Link>

          <Link to="/stats" className="action-card">
            <div className="action-icon">📊</div>
            <h3>View Analytics</h3>
            <p>Check usage and adoption metrics</p>
          </Link>

          <Link to="/tools" className="action-card">
            <div className="action-icon">🔍</div>
            <h3>Browse Tools</h3>
            <p>Discover available AI tools</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

