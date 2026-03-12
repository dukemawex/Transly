# Transly — Professional Translation SaaS Platform

[![CI](https://github.com/dukemawex/Transly/actions/workflows/ci.yml/badge.svg)](https://github.com/dukemawex/Transly/actions/workflows/ci.yml)
[![Security](https://github.com/dukemawex/Transly/actions/workflows/security.yml/badge.svg)](https://github.com/dukemawex/Transly/actions/workflows/security.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Transly is a **production-grade translation and localization SaaS platform** that helps businesses translate documents, websites, and applications into 100+ languages — powered by machine translation with optional human review.

---

## ✨ Features

- **Document Translation** — Upload and translate PDF, DOCX, TXT, HTML files
- **Website Localization** — Connect your site via API for real-time localization
- **100+ Languages** — Neural machine translation with quality tiers
- **Human Review** — Professional translator review for critical content
- **Project Management** — Organize translations by project, track status
- **Usage Dashboard** — Real-time word counts, history, and analytics
- **Team Collaboration** — Invite team members, assign roles
- **Stripe Billing** — Subscription management with free trial
- **REST API** — Full API access with API keys

## 📋 Plans

| Plan | Words/Month | Price |
|------|-------------|-------|
| Free | 5,000 | $0 |
| Pro | 50,000 | $49/mo |
| Business | 250,000 | $199/mo |
| Enterprise | Unlimited | Custom |

---

## 🏗️ Architecture

```
┌─────────────────┐    ┌─────────────────┐
│   Next.js 14    │    │   NestJS API    │
│   (Frontend)    │◄──►│   (Backend)     │
└─────────────────┘    └────────┬────────┘
                                │
                    ┌───────────┴───────────┐
                    │                       │
             ┌──────▼──────┐       ┌────────▼──────┐
             │ PostgreSQL  │       │     Redis      │
             │  (Primary)  │       │  (Cache/Queue) │
             └─────────────┘       └───────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Docker & Docker Compose
- PostgreSQL 15+
- Redis 7+

### Local Development

```bash
# Clone and install dependencies
git clone https://github.com/dukemawex/Transly.git
cd Transly

# Copy environment variables
cp .env.example .env
# Edit .env with your values

# Start all services with Docker Compose
docker-compose -f docker-compose.dev.yml up -d

# Install dependencies
npm install

# Start backend
cd apps/backend && npm run start:dev

# Start frontend (new terminal)
cd apps/frontend && npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

API docs available at [http://localhost:4000/api/docs](http://localhost:4000/api/docs)

---

## 📁 Repository Structure

```
Transly/
├── apps/
│   ├── frontend/          # Next.js 14 + TypeScript + Tailwind CSS
│   └── backend/           # NestJS + TypeScript + PostgreSQL
├── services/
│   ├── auth/              # Auth service (JWT)
│   ├── core/              # Core translation logic
│   ├── billing/           # Stripe billing
│   └── notifications/     # Email notifications
├── infrastructure/
│   ├── terraform/         # DigitalOcean infra as code
│   ├── kubernetes/        # K8s manifests
│   └── helm/              # Helm chart
├── .github/
│   └── workflows/         # CI/CD pipelines
└── docs/                  # Documentation
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, TypeScript, Tailwind CSS, TanStack Query |
| Backend | NestJS, TypeScript, TypeORM |
| Database | PostgreSQL 15 |
| Cache/Queue | Redis 7, BullMQ |
| Auth | JWT (access + refresh tokens) |
| Payments | Stripe |
| Infrastructure | DigitalOcean Kubernetes |
| CI/CD | GitHub Actions |
| Monitoring | Prometheus + Grafana |
| Error Tracking | Sentry |

---

## 📚 Documentation

- [Architecture Overview](docs/architecture.md)
- [API Reference](docs/api.md)
- [Deployment Guide](docs/deployment.md)
- [Development Guide](docs/development.md)
- [OpenAPI Spec](docs/openapi.yaml)

---

## 🔒 Security

- JWT authentication with refresh token rotation
- Rate limiting on all endpoints
- Role-based access control (admin, user, translator)
- API key authentication for integrations
- Secrets managed via Kubernetes Sealed Secrets
- Regular security scanning via CodeQL and Trivy

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.