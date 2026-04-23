# 🔐 SSL Vault — Certificate Inspector

A sleek, terminal-inspired SSL certificate checker that analyzes domains for validity, expiry, security grade, cipher suites, and more.

![SSL Vault Preview](https://img.shields.io/badge/SSL-Checker-00d4ff?style=for-the-badge&logo=lock)

---

## ✨ Features

- ✅ SSL certificate validity check
- 📅 Expiry date & days remaining with visual bar
- 🔡 Security grade (A+, B, C, F)
- 🔒 TLS protocol & cipher suite detection
- 🗂️ Subject Alternative Names (SAN) listing
- ⚡ Response time measurement
- 🔍 Self-signed & EV certificate detection
- 📋 SHA-1 & SHA-256 fingerprints
- 🔁 Bulk check (up to 5 domains, comma-separated)

---

## 📁 Project Structure

```
ssl-checker/
├── backend/
│   ├── server.js         # Express API server
│   └── package.json
├── frontend/
│   └── index.html        # Single-file UI (no build needed)
├── scripts/
│   ├── start.sh          # Start both servers
│   └── deploy.sh         # Deploy to free hosting
├── .github/
│   └── workflows/
│       └── deploy.yml    # GitHub Actions (auto-deploy)
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start (Local)

### Prerequisites
- [Node.js](https://nodejs.org/) v16+ installed

### 1. Install dependencies
```bash
cd backend
npm install
```

### 2. Start the API server
```bash
npm start
# Server runs at http://localhost:3001
```

### 3. Open the frontend
Open `frontend/index.html` in your browser — no build step needed!

Or use the helper script:
```bash
chmod +x scripts/start.sh
./scripts/start.sh
```

---

## 📤 GitHub Repository Setup

### Step 1 — Create a new repo
1. Go to [github.com/new](https://github.com/new)
2. Name it `ssl-vault` (or anything you like)
3. Keep it **Public**, don't add README (we have one)
4. Click **Create repository**

### Step 2 — Push your code
```bash
# Inside the ssl-checker folder
git init
git add .
git commit -m "🔐 Initial commit: SSL Vault Certificate Inspector"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ssl-vault.git
git push -u origin main
```

---

## 🌐 Free Hosting Options

### Option A — Frontend on GitHub Pages (Free, instant)
GitHub Pages hosts your static frontend for free at `https://username.github.io/ssl-vault`

1. Go to your repo → **Settings** → **Pages**
2. Source: **Deploy from a branch**
3. Branch: `main` → Folder: `/frontend`
4. Click **Save** — live in ~60 seconds!

> ⚠️ **Important**: GitHub Pages only hosts the frontend. You need a backend host too (see below).

### Option B — Backend on Render (Free tier)
[render.com](https://render.com) — Free Node.js hosting

1. Sign up at render.com with your GitHub account
2. New → **Web Service** → Connect your GitHub repo
3. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
4. Click **Deploy** — get a URL like `https://ssl-vault-api.onrender.com`
5. Update `API_BASE` in `frontend/index.html`:
   ```js
   const API_BASE = "https://ssl-vault-api.onrender.com";
   ```

### Option C — Full stack on Railway (Free $5 credit)
[railway.app](https://railway.app) — Easiest full-stack option

```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

### Option D — Backend on Cyclic (Free)
[cyclic.sh](https://cyclic.sh) — Free Node.js deployments

1. Connect GitHub at cyclic.sh
2. Select your repo
3. Done — auto-deploys on every push!

---

## 🔧 Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3001` | API server port |

---

## 📡 API Reference

### `GET /check?domain=example.com`

Check a single domain:
```
GET http://localhost:3001/check?domain=google.com
```

Check multiple domains (comma-separated, max 5):
```
GET http://localhost:3001/check?domain=google.com,github.com
```

**Response:**
```json
{
  "domain": "google.com",
  "valid": true,
  "expired": false,
  "securityGrade": "A+",
  "securityIssues": [],
  "certificate": {
    "subject": "*.google.com",
    "issuer": "GTS CA 1C3",
    "validFrom": "2024-01-15T...",
    "validTo": "2024-04-08T...",
    "daysUntilExpiry": 45,
    "percentUsed": 75,
    "bits": 256,
    "san": ["*.google.com", "google.com"],
    "isEV": false,
    "isSelfSigned": false
  },
  "connection": {
    "protocol": "TLSv1.3",
    "cipher": "TLS_AES_256_GCM_SHA384",
    "responseTime": 142,
    "trusted": true
  }
}
```

### `GET /health`
```json
{ "status": "ok" }
```

---

## 🔒 Security Grading

| Grade | Criteria |
|-------|----------|
| **A+** | Valid cert, TLS 1.2+, not expiring soon |
| **B** | Valid but expiring in < 30 days, or older TLS |
| **C** | Expiring in < 7 days |
| **F** | Expired, not yet valid, or connection failed |

---

## 🛠️ Tech Stack

- **Backend**: Node.js, Express, native `tls` module
- **Frontend**: Vanilla HTML/CSS/JS (zero dependencies, no build step)
- **Fonts**: Space Mono + Syne (Google Fonts)
- **Hosting**: GitHub Pages (frontend) + Render/Railway (backend)

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

Made with 🔐 for developers who care about security.
