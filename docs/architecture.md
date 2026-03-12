# Architecture

## System Overview

```
                          ┌─────────────────────────────────────────┐
                          │          DigitalOcean Cloud              │
                          │                                          │
  Browser / Mobile  ──►  │  ┌──────────┐    ┌──────────────────┐   │
                          │  │  DO LB   │    │  K8s Cluster     │   │
                          │  │ (HTTPS)  │───►│                  │   │
                          │  └──────────┘    │  ┌────────────┐  │   │
                          │                  │  │  Nginx     │  │   │
                          │                  │  │  Ingress   │  │   │
                          │                  │  └─────┬──────┘  │   │
                          │                  │        │         │   │
                          │                  │  ┌─────┴──────┐  │   │
                          │                  │  │            │  │   │
                          │                  │  ▼            ▼  │   │
                          │                  │ ┌──────┐ ┌──────┐│   │
                          │                  │ │Front │ │Back  ││   │
                          │                  │ │end   │ │end   ││   │
                          │                  │ │(x2+) │ │(x2+) ││   │
                          │                  │ └──────┘ └───┬──┘│   │
                          │                  │              │   │   │
                          │                  └──────────────┼───┘   │
                          │                                 │       │
                          │  ┌──────────────────────────────▼────┐  │
                          │  │        Managed Services           │  │
                          │  │  ┌──────────┐  ┌─────────────┐   │  │
                          │  │  │PostgreSQL│  │    Redis     │   │  │
                          │  │  │(2 nodes) │  │  (1 node)   │   │  │
                          │  │  └──────────┘  └─────────────┘   │  │
                          │  │                                   │  │
                          │  │  ┌───────────────────────────┐   │  │
                          │  │  │    Spaces (S3-compat)     │   │  │
                          │  │  └───────────────────────────┘   │  │
                          │  └───────────────────────────────────┘  │
                          └─────────────────────────────────────────┘
```

## Backend Module Architecture

```
NestJS Application
├── AuthModule         JWT auth, refresh tokens, guards
├── UsersModule        User CRUD, profile management
├── ProjectsModule     Translation project management
├── TranslationsModule Translation key/value management
├── OrdersModule       Order workflow (request → deliver)
├── BillingModule      Stripe subscription & webhooks
├── UsageModule        Per-plan usage tracking
└── NotificationsModule Email notifications via SendGrid
```

## Data Flow — Translation Request

```
Client
  │
  ▼
POST /api/orders
  │
  ▼
OrdersService ──► BullMQ Queue (Redis)
  │
  ▼
Translation Worker
  ├── Validates word count against plan quota
  ├── Stores source file in DO Spaces
  ├── Creates Translation records in PostgreSQL
  └── Sends email notification (SendGrid)
```

## CI/CD Pipeline

```
PR opened
  │
  ├─► ci.yml
  │     ├── Lint + typecheck (backend & frontend)
  │     ├── Unit tests with Postgres/Redis services
  │     └── Docker build check (no push)
  │
  └─► security.yml
        ├── CodeQL analysis
        ├── Trivy filesystem scan
        └── Trivy container scans

Push to main
  │
  └─► deploy.yml
        ├── Build & push images to DO Registry
        ├── helm upgrade --atomic
        └── Verify rollout
```
