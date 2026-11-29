# 🤖 GitHub Actions Workflows

This directory contains automated CI/CD workflows for the India Local Problems OS platform.

## 📋 Available Workflows

### 1. 🔄 CI Pipeline (`ci.yml`)
**Triggers:** Push/PR to main/develop

**Jobs:**
- ✅ Backend build & test (Maven)
- ✅ Frontend build & test (npm)
- ✅ Security vulnerability scan (Trivy)
- ✅ Docker image builds
- ✅ Code coverage (Codecov)

**Duration:** ~10-15 minutes

---

### 2. 🚀 CD Pipeline (`cd.yml`)
**Triggers:** Push to main, manual dispatch

**Jobs:**
- ✅ Automatic Render.com deployment
- ✅ Backend health checks
- ✅ Frontend health checks
- ✅ Smoke tests
- ✅ Deployment summary

**Duration:** ~10-15 minutes

---

### 3. 🔍 PR Quality Check (`pr-check.yml`)
**Triggers:** Pull request events

**Checks:**
- ✅ Conventional commit format
- ✅ PR description present
- ✅ No large files
- ✅ No exposed secrets
- ✅ Code statistics
- ✅ Quality score calculation

**Duration:** ~2-5 minutes

---

### 4. 📦 Dependency Updates (`dependency-update.yml`)
**Triggers:** Weekly (Monday 9 AM UTC), manual

**Checks:**
- ✅ Outdated npm packages
- ✅ Outdated Maven dependencies
- ✅ Weekly report generation

**Duration:** ~3-5 minutes

---

## 🎯 Workflow Status

| Workflow | Status | Last Run |
|----------|--------|----------|
| CI Pipeline | ✅ Ready | - |
| CD Pipeline | ✅ Ready | - |
| PR Check | ✅ Ready | - |
| Dependency Update | ✅ Ready | - |

---

## 🚦 How It Works

```
Developer Push → GitHub Actions CI → All Tests Pass → Render Auto-Deploy → Health Checks → ✅ Live
```

---

## 📚 Documentation

See [CI_CD_SETUP.md](../CI_CD_SETUP.md) for complete documentation.

---

## 🔧 Local Testing

Test workflows locally using [act](https://github.com/nektos/act):

```bash
# Install act
brew install act  # macOS
choco install act # Windows

# Run CI workflow
act push

# Run PR check
act pull_request
```

---

## 🎉 Features

- ✅ Automated testing on every push
- ✅ Security scanning with Trivy
- ✅ Docker build verification
- ✅ Automatic deployment to production
- ✅ Health monitoring
- ✅ PR quality validation
- ✅ Weekly dependency updates

---

**Setup Date:** November 26, 2026
**Status:** ✅ Fully Operational
