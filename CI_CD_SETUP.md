# 🚀 CI/CD Pipeline Documentation

## Overview

This project uses a **hybrid CI/CD approach**:
- **GitHub Actions** for Continuous Integration (CI)
- **Render.com** for Continuous Deployment (CD)

---

## 🔄 Pipeline Architecture

```
┌─────────────────┐
│   Git Push      │
│   to GitHub     │
└────────┬────────┘
         │
         ▼
┌─────────────────────────────────────────────┐
│         GitHub Actions CI/CD                │
│                                             │
│  ┌─────────────┐    ┌─────────────┐       │
│  │  Backend CI │    │ Frontend CI │       │
│  │   (Maven)   │    │   (npm)     │       │
│  └──────┬──────┘    └──────┬──────┘       │
│         │                   │               │
│         └────────┬──────────┘               │
│                  ▼                          │
│          ┌───────────────┐                 │
│          │ Security Scan │                 │
│          │   (Trivy)     │                 │
│          └───────┬───────┘                 │
│                  ▼                          │
│          ┌───────────────┐                 │
│          │ Docker Build  │                 │
│          │     Test      │                 │
│          └───────┬───────┘                 │
│                  │                          │
└──────────────────┼──────────────────────────┘
                   │
                   ▼
         ┌─────────────────┐
         │  All Checks     │
         │    Pass?        │
         └────────┬────────┘
                  │ YES
                  ▼
         ┌─────────────────┐
         │  Render.com     │
         │  Auto-Deploy    │
         │                 │
         │  ├─ Backend     │
         │  └─ Frontend    │
         └─────────────────┘
```

---

## 📋 GitHub Actions Workflows

### 1. **CI Pipeline** (`ci.yml`)

**Triggers:**
- Push to `main` or `develop` branches
- Pull requests to `main` or `develop`

**Jobs:**

#### Backend CI
- ✅ Checkout code
- ✅ Set up JDK 17
- ✅ Build with Maven
- ✅ Run unit tests
- ✅ Generate code coverage
- ✅ Upload to Codecov

#### Frontend CI
- ✅ Checkout code
- ✅ Set up Node.js 18
- ✅ Install dependencies
- ✅ Run linter
- ✅ TypeScript type check
- ✅ Build production bundle
- ✅ Run tests

#### Security Scan
- ✅ Run Trivy vulnerability scanner
- ✅ Upload results to GitHub Security

#### Docker Build Test
- ✅ Build backend Docker image
- ✅ Build frontend Docker image
- ✅ Verify images build successfully

---

### 2. **CD Pipeline** (`cd.yml`)

**Triggers:**
- Push to `main` branch
- Manual workflow dispatch

**Jobs:**

#### Deploy to Render
- ✅ Notify deployment start
- ✅ Wait for Render auto-deployment
- ✅ Health check backend (30 attempts)
- ✅ Health check frontend (20 attempts)
- ✅ Run smoke tests
- ✅ Generate deployment summary

**Endpoints Monitored:**
- Backend: `https://issuetracker-backend.onrender.com/actuator/health`
- Frontend: `https://issuetracker-jn0r.onrender.com`

---

### 3. **PR Quality Check** (`pr-check.yml`)

**Triggers:**
- Pull request opened, synchronized, or reopened

**Checks:**

#### PR Title
- ✅ Follows conventional commits format
- Format: `type(scope): description`
- Types: feat, fix, docs, style, refactor, test, chore, perf, ci, build, revert

#### PR Description
- ✅ Has non-empty description

#### Security
- ✅ No large files (>5MB)
- ✅ No exposed secrets/credentials

#### Statistics
- ✅ File counts
- ✅ Lines of code
- ✅ Changed files summary

#### Quality Score
- ✅ Calculates score out of 100
- ✅ Deducts points for issues

---

### 4. **Dependency Updates** (`dependency-update.yml`)

**Triggers:**
- Scheduled: Every Monday at 9 AM UTC
- Manual workflow dispatch

**Jobs:**
- ✅ Check outdated npm packages
- ✅ Check outdated Maven dependencies
- ✅ Generate weekly report

---

## 🌐 Render.com Deployment

### Configuration File: `render.yaml`

#### Database
```yaml
databases:
  - name: issuetracker-db
    databaseName: disaster_management
    plan: free
```

#### Backend Service
- **Type:** Web service
- **Runtime:** Docker
- **Port:** 8080
- **Health Check:** `/actuator/health`
- **Environment Variables:**
  - Database connection (auto-configured)
  - JWT secret (auto-generated)
  - CORS origins
  - Twilio credentials

#### Frontend Service
- **Type:** Web service
- **Runtime:** Docker
- **Environment Variables:**
  - API base URL
  - WebSocket URL

### Deployment Flow

1. **Push to GitHub** → Triggers GitHub Actions CI
2. **CI Passes** → Code is verified
3. **Render Detects Push** → Automatic deployment starts
4. **Build Phase:**
   - Render pulls latest code
   - Builds Docker images
   - Runs health checks
5. **Deploy Phase:**
   - Zero-downtime deployment
   - Updates live services
6. **Verification:**
   - GitHub Actions CD workflow verifies deployment
   - Runs smoke tests

---

## 🔐 Environment Variables

### Backend (Render)
```
PORT=8080
SPRING_DATASOURCE_URL=<auto-from-render>
SPRING_DATASOURCE_USERNAME=<auto-from-render>
SPRING_DATASOURCE_PASSWORD=<auto-from-render>
JWT_SECRET=<auto-generated>
JWT_EXPIRATION=86400000
SPRING_PROFILES_ACTIVE=prod
CORS_ALLOWED_ORIGINS=https://issuetracker-jn0r.onrender.com
TWILIO_ACCOUNT_SID=<your-sid>
TWILIO_AUTH_TOKEN=<your-token>
TWILIO_PHONE_NUMBER=<your-number>
```

### Frontend (Render)
```
VITE_API_BASE_URL=https://issuetracker-backend.onrender.com/api
VITE_WS_URL=wss://issuetracker-backend.onrender.com/ws
```

---

## 🧪 Testing Strategy

### Unit Tests
- **Backend:** JUnit + Mockito
- **Frontend:** Jest (when configured)

### Integration Tests
- **Backend:** Spring Boot Test
- **Frontend:** Cypress/Playwright (future)

### Smoke Tests (CD)
```bash
# Backend health check
curl https://issuetracker-backend.onrender.com/actuator/health

# Frontend availability
curl https://issuetracker-jn0r.onrender.com
```

---

## 📊 Monitoring & Observability

### Health Endpoints
```
Backend:  /actuator/health
Backend:  /actuator/info
Backend:  /actuator/metrics
```

### Logs
- **Render Dashboard:** Real-time logs
- **GitHub Actions:** Build logs

### Metrics
- **Build Time:** Tracked in GitHub Actions
- **Deployment Time:** ~5-10 minutes
- **Success Rate:** Visible in Actions tab

---

## 🚨 Failure Handling

### CI Failures
If any CI job fails:
1. ❌ GitHub shows failed status
2. 🚫 Merge is blocked (if branch protection enabled)
3. 👨‍💻 Developer fixes issues
4. 🔄 Push triggers CI again

### CD Failures
If deployment fails:
1. ❌ GitHub Actions CD shows failure
2. 🔔 Render dashboard shows error
3. 🔙 Previous version remains live (zero-downtime)
4. 👨‍💻 Developer investigates logs
5. 🔄 Fix and redeploy

### Rollback Strategy
```bash
# On Render.com dashboard:
1. Go to service (backend/frontend)
2. Click "Manual Deploy"
3. Select previous commit
4. Deploy
```

---

## 📈 Performance Metrics

### Build Times
- **Backend CI:** ~3-5 minutes
- **Frontend CI:** ~2-4 minutes
- **Docker Build:** ~2-3 minutes
- **Total CI Time:** ~7-12 minutes

### Deployment Times
- **Render Build:** ~5-8 minutes
- **Health Check Wait:** ~2-3 minutes
- **Total CD Time:** ~7-11 minutes

### Success Rates
- **CI Success Rate:** Target 95%+
- **CD Success Rate:** Target 90%+
- **Uptime:** Target 99.9%

---

## 🔧 Setup Instructions

### Prerequisites
1. GitHub repository
2. Render.com account
3. Codecov account (optional)

### Step 1: GitHub Actions
```bash
# Already done! Files created in .github/workflows/
# - ci.yml
# - cd.yml
# - pr-check.yml
# - dependency-update.yml
```

### Step 2: Connect Render
1. Go to [Render.com](https://render.com)
2. Click "New" → "Blueprint"
3. Connect GitHub repository
4. Select `render.yaml`
5. Click "Apply"

### Step 3: Configure Secrets
GitHub Settings → Secrets → Actions:
```
# Optional for enhanced features
CODECOV_TOKEN=<your-token>
RENDER_API_KEY=<your-api-key>
SLACK_WEBHOOK=<for-notifications>
```

### Step 4: Enable Branch Protection
GitHub Settings → Branches → Add rule:
- ✅ Require status checks before merging
- ✅ Require branches to be up to date
- ✅ Include administrators

---

## 🎯 Best Practices

### Commits
✅ Use conventional commits
```bash
feat: add user authentication
fix: resolve login bug
docs: update API documentation
```

### Pull Requests
✅ Always create PR for changes
✅ Add meaningful description
✅ Wait for CI to pass
✅ Request code review

### Branches
```
main      → Production (auto-deploy)
develop   → Development (auto-deploy to staging)
feature/* → Feature branches (no deploy)
fix/*     → Bug fixes (no deploy)
```

### Deployment
✅ Always test locally first
✅ Merge to develop → test on staging
✅ Merge to main → deploy to production
✅ Monitor deployment logs

---

## 🐛 Troubleshooting

### CI Failures

**Build Failed**
```bash
# Check logs in GitHub Actions
# Common issues:
- Dependency conflicts
- TypeScript errors
- Maven compilation errors
```

**Tests Failed**
```bash
# Fix tests locally:
cd backend && mvn test
cd frontend && npm test
```

**Docker Build Failed**
```bash
# Test locally:
docker build -t test-backend ./backend
docker build -t test-frontend ./frontend
```

### CD Failures

**Health Check Timeout**
```bash
# Check Render logs
# Common issues:
- Database connection failed
- Port configuration wrong
- Service crashed on startup
```

**Deployment Stuck**
```bash
# On Render dashboard:
1. Cancel current deployment
2. Check logs
3. Fix issue
4. Trigger manual deploy
```

---

## 📚 Additional Resources

### Documentation
- [GitHub Actions Docs](https://docs.github.com/actions)
- [Render.com Docs](https://render.com/docs)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)

### Badges
Add to README.md:
```markdown
![CI](https://github.com/YOUR_USERNAME/REPO_NAME/workflows/CI%20Pipeline/badge.svg)
![CD](https://github.com/YOUR_USERNAME/REPO_NAME/workflows/CD%20Pipeline/badge.svg)
```

---

## ✅ Current Status

| Component | Status | URL |
|-----------|--------|-----|
| **Backend** | 🟢 Live | https://issuetracker-backend.onrender.com |
| **Frontend** | 🟢 Live | https://issuetracker-jn0r.onrender.com |
| **Database** | 🟢 Running | (Render-managed) |
| **CI Pipeline** | ✅ Configured | GitHub Actions |
| **CD Pipeline** | ✅ Configured | Render + GitHub Actions |

---

## 🎉 Summary

Your CI/CD pipeline now includes:

✅ **Automated Testing** - Every push
✅ **Security Scanning** - Trivy vulnerability checks
✅ **Code Quality** - Linting, type checking
✅ **Docker Builds** - Verified images
✅ **Auto Deployment** - Push to main = deploy
✅ **Health Checks** - Automatic verification
✅ **PR Quality** - Automated PR checks
✅ **Dependency Updates** - Weekly scans

**Total Pipeline Time:** ~15-20 minutes from push to production! 🚀

---

**Last Updated:** November 26, 2026
**Version:** 1.0.0
**Status:** ✅ Fully Operational
