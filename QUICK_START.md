# Quick Start Guide

## Install Node.js (Required First Step)

Since Node.js is not currently installed, choose one of these methods:

### Option 1: Direct Download (Easiest) ⭐
1. Visit **https://nodejs.org/**
2. Download the **LTS version** for macOS
3. Run the installer
4. Restart your terminal

### Option 2: Using Homebrew
```bash
# Install Homebrew (if not installed)
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node
```

### Option 3: Using nvm (Node Version Manager)
```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart terminal or run:
source ~/.zshrc

# Install Node.js
nvm install --lts
nvm use --lts
```

## Verify Installation

After installing, verify it works:
```bash
node --version
npm --version
```

You should see version numbers (e.g., v18.x.x or v20.x.x)

## Run the Application

Once Node.js is installed, you have two options:

### Option A: Use the startup script (Recommended)
```bash
./start.sh
```

### Option B: Manual start
```bash
# Install all dependencies
npm run install-all

# Start the application
npm run dev
```

## Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## Troubleshooting

### Port already in use?
If port 5000 or 3000 is busy:
- Kill the process using the port
- Or change the PORT in `.env` file

### Permission errors?
Make sure the `uploads/` and `data/` directories have write permissions:
```bash
chmod -R 755 uploads data
```

### Still having issues?
Check that all dependencies installed correctly:
```bash
cd client && npm install && cd ..
npm install
```

