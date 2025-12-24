# Setup Guide

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)

## Installation

1. Install root dependencies:
```bash
npm install
```

2. Install client dependencies:
```bash
cd client
npm install
cd ..
```

Or use the convenience script:
```bash
npm run install-all
```

## Running the Application

### Development Mode

Run both server and client concurrently:
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend React app on http://localhost:3000

### Run Separately

Backend only:
```bash
npm run server
```

Frontend only:
```bash
npm run client
```

## Environment Variables

Create a `.env` file in the root directory:
```
PORT=5000
REACT_APP_API_URL=http://localhost:5000/api
JWT_SECRET=your-secret-key-here
```

## Project Structure

```
ai-hub/
├── server/
│   ├── index.js              # Main server file
│   ├── models/               # Data models
│   │   ├── database.js       # Database abstraction
│   │   ├── Tool.js           # Tool model
│   │   ├── Agent.js          # Agent model
│   │   └── DataLayer.js      # Data layer model
│   └── routes/               # API routes
│       ├── tools.js
│       ├── agents.js
│       ├── dataLayers.js
│       ├── upload.js
│       ├── auth.js
│       └── stats.js
├── client/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   └── App.js
│   └── public/
├── data/                      # JSON database files
│   ├── tools.json
│   ├── agents.json
│   └── dataLayers.json
└── uploads/                   # User uploaded files
```

## Features

### AI Tools
- Browse and search AI tools
- View usage and adoption metrics
- Access tool documentation and URLs

### AI Agents
- Browse available agents
- Upload your own agents
- Track agent usage and adoption
- Download agent files

### AI Data Layers
- Access data layer information
- View schemas and endpoints
- Track data layer usage

### Statistics Dashboard
- Overall usage metrics
- Adoption rates
- Top tools and agents by usage

### Agent Upload
- Upload agent files (JS, Python, JSON, YAML, ZIP, etc.)
- Add metadata (name, description, tags, capabilities)
- Set visibility (public/private)

## API Endpoints

### Tools
- `GET /api/tools` - Get all tools
- `GET /api/tools/:id` - Get tool by ID
- `POST /api/tools` - Create new tool
- `PUT /api/tools/:id` - Update tool
- `DELETE /api/tools/:id` - Delete tool
- `POST /api/tools/:id/usage` - Record usage

### Agents
- `GET /api/agents` - Get all agents
- `GET /api/agents/:id` - Get agent by ID
- `POST /api/agents` - Create new agent
- `PUT /api/agents/:id` - Update agent
- `DELETE /api/agents/:id` - Delete agent
- `POST /api/agents/:id/usage` - Record usage

### Data Layers
- `GET /api/data-layers` - Get all data layers
- `GET /api/data-layers/:id` - Get data layer by ID
- `POST /api/data-layers` - Create new data layer
- `PUT /api/data-layers/:id` - Update data layer
- `DELETE /api/data-layers/:id` - Delete data layer
- `POST /api/data-layers/:id/usage` - Record usage

### Upload
- `POST /api/upload/agent` - Upload agent file

### Statistics
- `GET /api/stats` - Get overall statistics

## Sample Data

The application comes with sample data in the `data/` directory:
- 3 sample AI tools
- 2 sample AI agents
- 2 sample data layers

## Next Steps

1. **Authentication**: Integrate with Monday's authentication system
2. **Database**: Migrate from JSON files to MongoDB or PostgreSQL
3. **File Storage**: Use cloud storage (S3, etc.) for uploaded files
4. **Advanced Features**:
   - Version control for agents
   - Agent marketplace
   - Ratings and reviews
   - Advanced analytics
   - Notifications

## Troubleshooting

### Port Already in Use
If port 5000 or 3000 is already in use, update the PORT in `.env` or kill the process using the port.

### CORS Issues
The server is configured to allow CORS from the React app. If you encounter issues, check the CORS configuration in `server/index.js`.

### File Upload Issues
Ensure the `uploads/` directory exists and has write permissions.

