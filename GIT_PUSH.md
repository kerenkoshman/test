# Pushing to GitHub

Your code has been committed locally. To push to GitHub, you need to authenticate.

## Option 1: Use Personal Access Token (Easiest)

1. **Create a Personal Access Token:**
   - Go to https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Give it a name like "AI Hub Push"
   - Select scope: `repo` (full control of private repositories)
   - Click "Generate token"
   - **Copy the token** (you won't see it again!)

2. **Push using the token:**
   ```bash
   git push -u origin main
   ```
   - When prompted for username: enter `kerenkoshman`
   - When prompted for password: **paste your token** (not your GitHub password)

## Option 2: Use SSH (Recommended for long-term)

1. **Check if you have SSH keys:**
   ```bash
   ls -al ~/.ssh
   ```

2. **If no SSH key, generate one:**
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```
   - Press Enter to accept default location
   - Optionally set a passphrase

3. **Add SSH key to GitHub:**
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```
   - Copy the output
   - Go to https://github.com/settings/keys
   - Click "New SSH key"
   - Paste your key and save

4. **Change remote to SSH:**
   ```bash
   git remote set-url origin git@github.com:kerenkoshman/AI-hub.git
   ```

5. **Push:**
   ```bash
   git push -u origin main
   ```

## Option 3: Use GitHub Desktop

1. Download GitHub Desktop: https://desktop.github.com/
2. Sign in with your GitHub account
3. File → Add Local Repository
4. Select the AI-hub folder
5. Click "Publish repository"

## Option 4: Manual Push via Terminal

After setting up authentication (Option 1 or 2), run:
```bash
cd /Users/kerenko/Desktop/AI-hub
git push -u origin main
```

## Verify Push

After pushing, check your repository:
https://github.com/kerenkoshman/AI-hub

You should see all your files there!

