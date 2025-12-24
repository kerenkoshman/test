import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Academy.css';

const Academy = () => {
  const [activeSection, setActiveSection] = useState('policy');

  return (
    <div className="academy-page">
      <div className="page-header">
        <h1>AI Hub Academy</h1>
        <p>Learn about AI tools policies and how to build agents at Monday.com</p>
      </div>

      <div className="academy-container">
        <div className="academy-sidebar">
          <nav className="academy-nav">
            <button
              className={`nav-item ${activeSection === 'policy' ? 'active' : ''}`}
              onClick={() => setActiveSection('policy')}
            >
              <span className="nav-icon">📋</span>
              <span>AI Tools Policy</span>
            </button>
            <button
              className={`nav-item ${activeSection === 'guide' ? 'active' : ''}`}
              onClick={() => setActiveSection('guide')}
            >
              <span className="nav-icon">🚀</span>
              <span>Building Agents Guide</span>
            </button>
            <button
              className={`nav-item ${activeSection === 'best-practices' ? 'active' : ''}`}
              onClick={() => setActiveSection('best-practices')}
            >
              <span className="nav-icon">✨</span>
              <span>Best Practices</span>
            </button>
          </nav>
        </div>

        <div className="academy-content">
          {activeSection === 'policy' && <AIToolsPolicy />}
          {activeSection === 'guide' && <BuildingAgentsGuide />}
          {activeSection === 'best-practices' && <BestPractices />}
        </div>
      </div>
    </div>
  );
};

const AIToolsPolicy = () => {
  return (
    <div className="academy-section">
      <h2>AI Tools Policy</h2>
      <div className="policy-intro">
        <p>
          This policy outlines the guidelines and standards for using AI tools and building AI agents 
          at Monday.com. All employees must adhere to these policies to ensure safe, ethical, and 
          effective use of AI technologies.
        </p>
      </div>

      <div className="policy-section">
        <h3>1. General Principles</h3>
        <ul>
          <li>
            <strong>Security First:</strong> All AI tools and agents must comply with Monday.com's 
            security standards and data protection policies.
          </li>
          <li>
            <strong>Privacy Protection:</strong> Never use AI tools with sensitive customer data 
            without proper authorization and encryption.
          </li>
          <li>
            <strong>Transparency:</strong> Clearly document the purpose, capabilities, and limitations 
            of any AI tool or agent you create.
          </li>
          <li>
            <strong>Accountability:</strong> You are responsible for the actions and outputs of any 
            AI tool or agent you deploy.
          </li>
        </ul>
      </div>

      <div className="policy-section">
        <h3>2. Tool Usage Guidelines</h3>
        <h4>Approved AI Tools</h4>
        <ul>
          <li>Only use AI tools that have been approved and listed in the AI Hub</li>
          <li>Before using a new external AI tool, submit it for review to the AI Governance team</li>
          <li>Prefer internal tools and agents when available</li>
        </ul>

        <h4>Data Handling</h4>
        <ul>
          <li>Never input PII (Personally Identifiable Information) into public AI tools</li>
          <li>Use approved data layers for accessing internal data</li>
          <li>Always validate and sanitize data before processing with AI tools</li>
          <li>Log all AI tool usage for audit and compliance purposes</li>
        </ul>
      </div>

      <div className="policy-section">
        <h3>3. Agent Development Standards</h3>
        <h4>Before Development</h4>
        <ul>
          <li>Check if a similar agent already exists in the AI Hub</li>
          <li>Define clear use cases and success metrics</li>
          <li>Get approval from your team lead or product manager</li>
          <li>Review security and privacy requirements</li>
        </ul>

        <h4>During Development</h4>
        <ul>
          <li>Follow Monday.com coding standards and best practices</li>
          <li>Implement proper error handling and logging</li>
          <li>Include comprehensive documentation</li>
          <li>Test thoroughly in a sandbox environment</li>
        </ul>

        <h4>Before Deployment</h4>
        <ul>
          <li>Complete security review and approval</li>
          <li>Add agent to the AI Hub with complete metadata</li>
          <li>Provide usage documentation and examples</li>
          <li>Set up monitoring and alerting</li>
        </ul>
      </div>

      <div className="policy-section">
        <h3>4. Compliance & Ethics</h3>
        <ul>
          <li>
            <strong>Bias Prevention:</strong> Regularly audit AI outputs for bias and ensure 
            fair representation
          </li>
          <li>
            <strong>Human Oversight:</strong> Critical decisions should always involve human review
          </li>
          <li>
            <strong>Transparency:</strong> Users should understand when they're interacting with AI
          </li>
          <li>
            <strong>Data Retention:</strong> Follow data retention policies for all AI-generated content
          </li>
        </ul>
      </div>

      <div className="policy-section">
        <h3>5. Reporting & Support</h3>
        <ul>
          <li>Report security issues immediately to security@monday.com</li>
          <li>Submit questions or concerns to the AI Governance team</li>
          <li>Request new tool approvals through the AI Hub</li>
          <li>Share feedback and improvements via the AI Hub community</li>
        </ul>
      </div>

      <div className="policy-footer">
        <p>
          <strong>Last Updated:</strong> January 2024<br />
          <strong>Policy Owner:</strong> AI Governance Team<br />
          <strong>Contact:</strong> ai-governance@monday.com
        </p>
      </div>
    </div>
  );
};

const BuildingAgentsGuide = () => {
  return (
    <div className="academy-section">
      <h2>Building AI Agents at Monday.com</h2>
      <div className="guide-intro">
        <p>
          This comprehensive guide will walk you through the process of building, testing, and 
          deploying AI agents at Monday.com. Follow these steps to create agents that are secure, 
          effective, and aligned with Monday.com standards.
        </p>
      </div>

      <div className="guide-section">
        <h3>Step 1: Planning Your Agent</h3>
        <h4>Define Your Use Case</h4>
        <ul>
          <li>Identify the specific problem your agent will solve</li>
          <li>Determine the target users and their needs</li>
          <li>Define success metrics (e.g., time saved, accuracy, adoption rate)</li>
          <li>Research existing solutions in the AI Hub</li>
        </ul>

        <h4>Technical Requirements</h4>
        <ul>
          <li>Choose the appropriate AI model (GPT-4, Claude, etc.)</li>
          <li>Identify required data sources and integrations</li>
          <li>Determine the agent's capabilities and limitations</li>
          <li>Plan for error handling and edge cases</li>
        </ul>
      </div>

      <div className="guide-section">
        <h3>Step 2: Development Environment Setup</h3>
        <h4>Prerequisites</h4>
        <ul>
          <li>Access to Monday.com development environment</li>
          <li>API keys for required AI services (stored securely)</li>
          <li>Access to relevant data layers and integrations</li>
          <li>Development tools (Python, Node.js, or preferred language)</li>
        </ul>

        <h4>Project Structure</h4>
        <pre className="code-block">
{`agent-name/
├── src/
│   ├── agent.py          # Main agent logic
│   ├── config.py          # Configuration
│   └── utils.py           # Helper functions
├── tests/
│   └── test_agent.py      # Unit tests
├── docs/
│   └── README.md          # Documentation
├── requirements.txt        # Dependencies
└── .env.example           # Environment variables template`}
        </pre>
      </div>

      <div className="guide-section">
        <h3>Step 3: Building Your Agent</h3>
        <h4>Core Components</h4>
        <ul>
          <li>
            <strong>Agent Class:</strong> Main agent logic with initialization, processing, and response methods
          </li>
          <li>
            <strong>Prompt Engineering:</strong> Design effective prompts for your use case
          </li>
          <li>
            <strong>Data Integration:</strong> Connect to required data sources using approved data layers
          </li>
          <li>
            <strong>Error Handling:</strong> Implement comprehensive error handling and fallbacks
          </li>
        </ul>

        <h4>Example Agent Structure</h4>
        <pre className="code-block">
{`class MyAgent:
    def __init__(self, config):
        self.config = config
        self.model = self._initialize_model()
        self.data_layer = self._connect_data_layer()
    
    def process(self, user_input):
        try:
            # Validate input
            validated_input = self._validate_input(user_input)
            
            # Retrieve context
            context = self._get_context(validated_input)
            
            # Generate response
            response = self._generate_response(validated_input, context)
            
            # Log usage
            self._log_usage(user_input, response)
            
            return response
        except Exception as e:
            return self._handle_error(e)
    
    def _generate_response(self, input, context):
        prompt = self._build_prompt(input, context)
        return self.model.generate(prompt)`}
        </pre>
      </div>

      <div className="guide-section">
        <h3>Step 4: Security & Privacy</h3>
        <h4>Security Checklist</h4>
        <ul>
          <li>✅ Never hardcode API keys or secrets</li>
          <li>✅ Use environment variables for sensitive data</li>
          <li>✅ Implement input validation and sanitization</li>
          <li>✅ Use approved authentication methods</li>
          <li>✅ Encrypt sensitive data in transit and at rest</li>
          <li>✅ Implement rate limiting to prevent abuse</li>
        </ul>

        <h4>Privacy Considerations</h4>
        <ul>
          <li>Only access data that's necessary for the agent's function</li>
          <li>Anonymize or pseudonymize data when possible</li>
          <li>Implement data retention policies</li>
          <li>Provide clear privacy notices to users</li>
        </ul>
      </div>

      <div className="guide-section">
        <h3>Step 5: Testing</h3>
        <h4>Unit Testing</h4>
        <ul>
          <li>Test individual components and methods</li>
          <li>Test error handling and edge cases</li>
          <li>Test with various input types and formats</li>
        </ul>

        <h4>Integration Testing</h4>
        <ul>
          <li>Test with real data sources (sandbox environment)</li>
          <li>Test API integrations and data layer connections</li>
          <li>Test end-to-end workflows</li>
        </ul>

        <h4>User Acceptance Testing</h4>
        <ul>
          <li>Conduct testing with target users</li>
          <li>Gather feedback on usability and accuracy</li>
          <li>Measure against success metrics</li>
        </ul>
      </div>

      <div className="guide-section">
        <h3>Step 6: Documentation</h3>
        <h4>Required Documentation</h4>
        <ul>
          <li>
            <strong>README:</strong> Overview, installation, usage examples
          </li>
          <li>
            <strong>API Documentation:</strong> Input/output formats, parameters, examples
          </li>
          <li>
            <strong>Architecture:</strong> System design, data flow, integrations
          </li>
          <li>
            <strong>Deployment Guide:</strong> Setup instructions, configuration, monitoring
          </li>
        </ul>
      </div>

      <div className="guide-section">
        <h3>Step 7: Deployment</h3>
        <h4>Pre-Deployment Checklist</h4>
        <ul>
          <li>✅ Security review completed</li>
          <li>✅ All tests passing</li>
          <li>✅ Documentation complete</li>
          <li>✅ Monitoring and alerting configured</li>
          <li>✅ Rollback plan prepared</li>
        </ul>

        <h4>Adding to AI Hub</h4>
        <ol>
          <li>Navigate to the Upload page in AI Hub</li>
          <li>Upload your agent file</li>
          <li>Fill in all required metadata:
            <ul>
              <li>Name and description</li>
              <li>Category and tags</li>
              <li>Capabilities and use cases</li>
              <li>Owner information</li>
            </ul>
          </li>
          <li>Set visibility (public or private)</li>
          <li>Submit for review</li>
        </ol>
      </div>

      <div className="guide-section">
        <h3>Step 8: Monitoring & Maintenance</h3>
        <h4>Key Metrics</h4>
        <ul>
          <li>Usage count and adoption rate</li>
          <li>Error rates and types</li>
          <li>Response times and performance</li>
          <li>User feedback and ratings</li>
        </ul>

        <h4>Maintenance</h4>
        <ul>
          <li>Regularly review and update prompts</li>
          <li>Monitor for bias and accuracy issues</li>
          <li>Update dependencies and security patches</li>
          <li>Gather and incorporate user feedback</li>
        </ul>
      </div>

      <div className="guide-resources">
        <h3>Additional Resources</h3>
        <ul>
          <li>
            <Link to="/agents">Browse Existing Agents</Link> - Learn from examples
          </li>
          <li>
            <Link to="/tools">Available Tools</Link> - See what tools you can use
          </li>
          <li>
            <Link to="/data-layers">Data Layers</Link> - Access approved data sources
          </li>
          <li>
            <strong>Slack Channel:</strong> #ai-hub-dev - Get help from the community
          </li>
          <li>
            <strong>Office Hours:</strong> Every Tuesday 2-3 PM - Ask questions in person
          </li>
        </ul>
      </div>
    </div>
  );
};

const BestPractices = () => {
  return (
    <div className="academy-section">
      <h2>Best Practices for AI Agents</h2>
      
      <div className="guide-section">
        <h3>Prompt Engineering</h3>
        <ul>
          <li>
            <strong>Be Specific:</strong> Clear, detailed prompts produce better results
          </li>
          <li>
            <strong>Provide Context:</strong> Include relevant background information
          </li>
          <li>
            <strong>Use Examples:</strong> Few-shot learning improves accuracy
          </li>
          <li>
            <strong>Iterate:</strong> Test and refine prompts based on outputs
          </li>
        </ul>
      </div>

      <div className="guide-section">
        <h3>Error Handling</h3>
        <ul>
          <li>Always implement try-catch blocks</li>
          <li>Provide meaningful error messages to users</li>
          <li>Log errors for debugging and monitoring</li>
          <li>Implement graceful fallbacks</li>
        </ul>
      </div>

      <div className="guide-section">
        <h3>Performance Optimization</h3>
        <ul>
          <li>Cache frequently used data and responses</li>
          <li>Implement rate limiting</li>
          <li>Use async/await for I/O operations</li>
          <li>Optimize token usage in API calls</li>
        </ul>
      </div>

      <div className="guide-section">
        <h3>User Experience</h3>
        <ul>
          <li>Provide clear instructions and examples</li>
          <li>Show progress indicators for long operations</li>
          <li>Validate inputs before processing</li>
          <li>Offer helpful error messages and suggestions</li>
        </ul>
      </div>
    </div>
  );
};

export default Academy;

