import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Tools from './pages/Tools';
import Agents from './pages/Agents';
import DataLayers from './pages/DataLayers';
import Upload from './pages/Upload';
import Stats from './pages/Stats';
import Academy from './pages/Academy';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/data-layers" element={<DataLayers />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/stats" element={<Stats />} />
            <Route path="/academy" element={<Academy />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

