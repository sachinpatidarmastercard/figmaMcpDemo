# Managing Multiple GitHub Accounts - Setup Guide

## Current Situation
- **Account 1**: `sachin1508Patidar` (currently cached in macOS Keychain)
- **Account 2**: `sachinpatidarmastercard` (repository owner - needs authentication)
- **Issue**: Git is using wrong account credentials

---

## Solution: SSH Keys for Multiple Accounts

### Step 1: Generate SSH Keys for Each Account

```bash
# Generate SSH key for sachin1508Patidar account
ssh-keygen -t ed25519 -C "your-email-for-account1@example.com" -f ~/.ssh/id_ed25519_sachin1508

# Generate SSH key for sachinpatidarmastercard account
ssh-keygen -t ed25519 -C "your-email-for-mastercard@example.com" -f ~/.ssh/id_ed25519_mastercard
```

**Note**: Press Enter when asked for passphrase (or set one for security)

---

### Step 2: Add SSH Keys to SSH Agent

```bash
# Start SSH agent
eval "$(ssh-agent -s)"

# Add both keys
ssh-add ~/.ssh/id_ed25519_sachin1508
ssh-add ~/.ssh/id_ed25519_mastercard

# Verify keys are added
ssh-add -l
```

---

### Step 3: Configure SSH Config File

Create/edit `~/.ssh/config`:

```bash
# GitHub - sachin1508Patidar account
Host github-sachin1508
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_sachin1508
    IdentitiesOnly yes

# GitHub - sachinpatidarmastercard account
Host github-mastercard
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_mastercard
    IdentitiesOnly yes
```

---

### Step 4: Add Public Keys to GitHub Accounts

#### For sachin1508Patidar:
```bash
# Copy public key to clipboard
cat ~/.ssh/id_ed25519_sachin1508.pub | pbcopy

# Then:
# 1. Go to https://github.com/settings/keys
# 2. Click "New SSH key"
# 3. Title: "MacBook - sachin1508"
# 4. Paste the key
# 5. Click "Add SSH key"
```

#### For sachinpatidarmastercard:
```bash
# Copy public key to clipboard
cat ~/.ssh/id_ed25519_mastercard.pub | pbcopy

# Then:
# 1. Log out from sachin1508Patidar
# 2. Log in to sachinpatidarmastercard
# 3. Go to https://github.com/settings/keys
# 4. Click "New SSH key"
# 5. Title: "MacBook - mastercard"
# 6. Paste the key
# 7. Click "Add SSH key"
```

---

### Step 5: Update Remote URL for This Repository

```bash
# Navigate to your project
cd /Users/sachinpatidar/Figma/MCPServerDemo

# Change remote URL to use SSH with the correct host
git remote set-url origin git@github-mastercard:sachinpatidarmastercard/figmaMcpDemo.git

# Verify the change
git remote -v
```

---

### Step 6: Configure Git User for This Repository

```bash
# Set the correct user for THIS repository only
git config user.name "sachinpatidarmastercard"
git config user.email "your-mastercard-email@example.com"

# Verify
git config user.name
git config user.email
```

---

### Step 7: Test SSH Connection

```bash
# Test connection to sachin1508Patidar account
ssh -T git@github-sachin1508

# Test connection to sachinpatidarmastercard account
ssh -T git@github-mastercard

# Expected output for both:
# "Hi [username]! You've successfully authenticated, but GitHub does not provide shell access."
```

---

### Step 8: Push Your Code

```bash
git add .
git commit -m "Initial commit with Figma MCP dashboard"
git push origin master
```

---

## Future Usage

### For New Repositories

#### When cloning/creating repo for sachin1508Patidar:
```bash
git clone git@github-sachin1508:sachin1508Patidar/repo-name.git
cd repo-name
git config user.name "sachin1508Patidar"
git config user.email "your-email-account1@example.com"
```

#### When cloning/creating repo for sachinpatidarmastercard:
```bash
git clone git@github-mastercard:sachinpatidarmastercard/repo-name.git
cd repo-name
git config user.name "sachinpatidarmastercard"
git config user.email "your-email-mastercard@example.com"
```

---

## Quick Reference Commands

```bash
# List SSH keys in agent
ssh-add -l

# Remove all keys from agent
ssh-add -D

# Add specific key
ssh-add ~/.ssh/id_ed25519_mastercard

# Check which account a repo is configured for
git remote -v
git config user.name
git config user.email

# Switch remote URL between accounts
git remote set-url origin git@github-mastercard:owner/repo.git
git remote set-url origin git@github-sachin1508:owner/repo.git
```

---

## Troubleshooting

### "Permission denied" error
```bash
# Check SSH connection
ssh -T git@github-mastercard

# If fails, verify:
# 1. Public key is added to GitHub account
# 2. SSH agent has the key: ssh-add -l
# 3. SSH config is correct: cat ~/.ssh/config
```

### Wrong commit author
```bash
# Change author of last commit
git commit --amend --author="Name <email@example.com>" --no-edit

# Change author of multiple commits (use carefully!)
git rebase -i HEAD~3  # For last 3 commits
```

### Clear macOS Keychain credentials (if still having HTTPS issues)
```bash
# Open Keychain Access app
# Search for "github.com"
# Delete all GitHub entries
# Or via command line:
git credential-osxkeychain erase
# Then type:
host=github.com
protocol=https
# Press Enter twice
```

---

## Alternative: Use GitHub CLI (gh)

If you prefer, you can also use GitHub CLI which handles authentication automatically:

```bash
# Install GitHub CLI
brew install gh

# Login to each account (will open browser)
gh auth login

# Switch between accounts
gh auth switch
```

---

## VS Code Git Extension

VS Code will automatically use your SSH configuration. No additional setup needed in VS Code once SSH is configured properly.

**Settings to check in VS Code** (optional):
```json
{
  "git.enableCommitSigning": true,  // If you want signed commits
  "git.confirmSync": false           // Skip sync confirmation
}
```

---

## Summary

✅ SSH keys provide secure, password-less authentication  
✅ SSH config file allows multiple GitHub accounts  
✅ Different host aliases (`github-sachin1508`, `github-mastercard`)  
✅ Repository-level git config for user name/email  
✅ No credential conflicts or keychain issues  

**Most Important**: Always use the correct SSH host when setting remote URLs!
