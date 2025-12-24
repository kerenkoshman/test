import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <h1>🤖 AI Hub</h1>
        </Link>
        <div className="navbar-links">
          <Link to="/" className={`nav-link ${isActive('/')}`}>
            Home
          </Link>
          <Link to="/tools" className={`nav-link ${isActive('/tools')}`}>
            Tools
          </Link>
          <Link to="/agents" className={`nav-link ${isActive('/agents')}`}>
            Agents
          </Link>
          <Link to="/data-layers" className={`nav-link ${isActive('/data-layers')}`}>
            Data Layers
          </Link>
          <Link to="/upload" className={`nav-link ${isActive('/upload')}`}>
            Upload
          </Link>
          <Link to="/stats" className={`nav-link ${isActive('/stats')}`}>
            Stats
          </Link>
          <Link to="/academy" className={`nav-link ${isActive('/academy')}`}>
            Academy
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

