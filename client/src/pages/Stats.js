import React, { useEffect, useState } from 'react';
import { statsAPI } from '../services/api';
import './Stats.css';

const Stats = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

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

  if (loading) {
    return <div className="loading">Loading statistics...</div>;
  }

  if (!stats) {
    return <div className="error">Failed to load statistics</div>;
  }

  const totalUsage = stats.totalUsage.tools + stats.totalUsage.agents + stats.totalUsage.dataLayers;
  const totalAdoption = stats.totalAdoption.tools + stats.totalAdoption.agents + stats.totalAdoption.dataLayers;

  return (
    <div className="stats-page">
      <div className="page-header">
        <h1>Usage & Adoption Statistics</h1>
        <p>Track usage and adoption metrics across all AI resources</p>
      </div>

      <div className="stats-overview">
        <div className="overview-card">
          <div className="overview-icon">📊</div>
          <div className="overview-content">
            <h2>Total Resources</h2>
            <div className="overview-value">
              {stats.totalTools + stats.totalAgents + stats.totalDataLayers}
            </div>
            <div className="overview-breakdown">
              <span>{stats.totalTools} Tools</span>
              <span>•</span>
              <span>{stats.totalAgents} Agents</span>
              <span>•</span>
              <span>{stats.totalDataLayers} Data Layers</span>
            </div>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">📈</div>
          <div className="overview-content">
            <h2>Total Usage</h2>
            <div className="overview-value">{totalUsage}</div>
            <div className="overview-breakdown">
              <span>Tools: {stats.totalUsage.tools}</span>
              <span>•</span>
              <span>Agents: {stats.totalUsage.agents}</span>
              <span>•</span>
              <span>Data: {stats.totalUsage.dataLayers}</span>
            </div>
          </div>
        </div>

        <div className="overview-card">
          <div className="overview-icon">👥</div>
          <div className="overview-content">
            <h2>Total Adoption</h2>
            <div className="overview-value">{totalAdoption} users</div>
            <div className="overview-breakdown">
              <span>Tools: {stats.totalAdoption.tools}</span>
              <span>•</span>
              <span>Agents: {stats.totalAdoption.agents}</span>
              <span>•</span>
              <span>Data: {stats.totalAdoption.dataLayers}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="top-resources">
        <div className="top-section">
          <h2>Top Tools by Usage</h2>
          {stats.topTools.length === 0 ? (
            <p className="no-data">No usage data available</p>
          ) : (
            <div className="top-list">
              {stats.topTools.map((tool, index) => (
                <div key={tool.id} className="top-item">
                  <div className="top-rank">#{index + 1}</div>
                  <div className="top-info">
                    <div className="top-name">{tool.name}</div>
                    <div className="top-usage">{tool.usageCount} uses</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="top-section">
          <h2>Top Agents by Usage</h2>
          {stats.topAgents.length === 0 ? (
            <p className="no-data">No usage data available</p>
          ) : (
            <div className="top-list">
              {stats.topAgents.map((agent, index) => (
                <div key={agent.id} className="top-item">
                  <div className="top-rank">#{index + 1}</div>
                  <div className="top-info">
                    <div className="top-name">{agent.name}</div>
                    <div className="top-usage">{agent.usageCount} uses</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Stats;

