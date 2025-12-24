import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { uploadAPI } from '../services/api';
import './Upload.css';

const Upload = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: 'user-uploaded',
    tags: '',
    capabilities: '',
    isPublic: true,
  });
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);

    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    setUploading(true);

    try {
      const uploadFormData = new FormData();
      uploadFormData.append('file', file);
      uploadFormData.append('name', formData.name || file.name);
      uploadFormData.append('description', formData.description);
      uploadFormData.append('category', formData.category);
      uploadFormData.append('isPublic', formData.isPublic);
      
      if (formData.tags) {
        uploadFormData.append('tags', JSON.stringify(formData.tags.split(',').map(t => t.trim())));
      }
      
      if (formData.capabilities) {
        uploadFormData.append('capabilities', JSON.stringify(formData.capabilities.split(',').map(c => c.trim())));
      }

      const response = await uploadAPI.uploadAgent(uploadFormData);
      
      setSuccess(true);
      setTimeout(() => {
        navigate('/agents');
      }, 2000);
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to upload agent');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="upload-page">
      <div className="page-header">
        <h1>Upload AI Agent</h1>
        <p>Share your AI agent with the Monday team</p>
      </div>

      <div className="upload-form-container">
        <form onSubmit={handleSubmit} className="upload-form">
          <div className="form-group">
            <label htmlFor="file">Agent File *</label>
            <input
              type="file"
              id="file"
              onChange={handleFileChange}
              accept=".js,.py,.json,.yaml,.yml,.zip,.tar,.gz"
              required
            />
            <small>Accepted formats: .js, .py, .json, .yaml, .yml, .zip, .tar, .gz (Max 50MB)</small>
          </div>

          <div className="form-group">
            <label htmlFor="name">Agent Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter agent name (defaults to filename)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              placeholder="Describe what your agent does..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
            >
              <option value="user-uploaded">User Uploaded</option>
              <option value="automation">Automation</option>
              <option value="analysis">Analysis</option>
              <option value="communication">Communication</option>
              <option value="data-processing">Data Processing</option>
              <option value="general">General</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags (comma-separated)</label>
            <input
              type="text"
              id="tags"
              name="tags"
              value={formData.tags}
              onChange={handleInputChange}
              placeholder="e.g., nlp, automation, python"
            />
          </div>

          <div className="form-group">
            <label htmlFor="capabilities">Capabilities (comma-separated)</label>
            <input
              type="text"
              id="capabilities"
              name="capabilities"
              value={formData.capabilities}
              onChange={handleInputChange}
              placeholder="e.g., text-analysis, data-extraction"
            />
          </div>

          <div className="form-group checkbox-group">
            <label>
              <input
                type="checkbox"
                name="isPublic"
                checked={formData.isPublic}
                onChange={handleInputChange}
              />
              Make this agent public
            </label>
          </div>

          {error && <div className="error-message">{error}</div>}
          {success && <div className="success-message">Agent uploaded successfully! Redirecting...</div>}

          <button type="submit" className="submit-button" disabled={uploading}>
            {uploading ? 'Uploading...' : 'Upload Agent'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Upload;

