# Installing Node.js

To run this AI Hub application, you need Node.js and npm installed. Here are the options:

## Option 1: Install Node.js directly (Recommended)

1. Visit https://nodejs.org/
2. Download the LTS (Long Term Support) version for macOS
3. Run the installer
4. Verify installation by opening a new terminal and running:
   ```bash
   node --version
   npm --version
   ```

## Option 2: Install using Homebrew

1. First, install Homebrew (if not already installed):
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```

2. Then install Node.js:
   ```bash
   brew install node
   ```

## Option 3: Install using nvm (Node Version Manager)

1. Install nvm:
   ```bash
   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
   ```

2. Restart your terminal or run:
   ```bash
   source ~/.zshrc
   ```

3. Install Node.js:
   ```bash
   nvm install --lts
   nvm use --lts
   ```

## After Installation

Once Node.js is installed, return to the project directory and run:

```bash
cd /Users/kerenko/Desktop/AI-hub
npm run install-all
npm run dev
```

This will:
1. Install all backend dependencies
2. Install all frontend dependencies
3. Start both the backend server (port 5000) and frontend (port 3000)

Then open your browser to http://localhost:3000

