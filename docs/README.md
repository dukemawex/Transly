# Transly Documentation

Welcome to the Transly documentation. Transly is a translation & localisation SaaS platform built on Next.js 14, NestJS, PostgreSQL, Redis, and DigitalOcean infrastructure.

## Table of Contents

- [Architecture](./architecture.md)
- [API Reference](./api.md)
- [Deployment Guide](./deployment.md)
- [Local Development](./development.md)
- [OpenAPI Spec](./openapi.yaml)

## Quick Start (Local)

```bash
# 1. Clone and install
git clone https://github.com/your-org/transly.git && cd transly
cp .env.example .env   # fill in required values

# 2. Start full stack with Docker Compose
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up --build

# 3. Access
#   Frontend:  http://localhost:3000
#   Backend:   http://localhost:3001
#   API Docs:  http://localhost:3001/api (Swagger, dev only)
```

## Stack Overview

| Layer | Technology |
|---|---|
| Frontend | Next.js 14, TypeScript, Tailwind CSS |
| Backend | NestJS, TypeScript |
| Database | PostgreSQL 16 |
| Cache / Queue | Redis 7, BullMQ |
| Auth | JWT (access + refresh tokens) |
| Payments | Stripe |
| Storage | DigitalOcean Spaces |
| Container Registry | registry.digitalocean.com/transly |
| Orchestration | DigitalOcean Kubernetes |
| IaC | Terraform |
| CI/CD | GitHub Actions + Helm |
