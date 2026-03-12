# API Reference

Base URL: `https://api.transly.app`  
All endpoints (except auth) require `Authorization: Bearer <access_token>`.

## Authentication

### POST /auth/signup
Create a new account.
```json
{ "email": "user@example.com", "password": "Str0ng!", "name": "Jane Doe" }
```
**Response 201:** `{ "user": {...}, "accessToken": "...", "refreshToken": "..." }`

### POST /auth/login
```json
{ "email": "user@example.com", "password": "Str0ng!" }
```
**Response 200:** `{ "accessToken": "...", "refreshToken": "..." }`

### POST /auth/refresh
```json
{ "refreshToken": "..." }
```
**Response 200:** `{ "accessToken": "...", "refreshToken": "..." }`

### POST /auth/logout
Invalidates refresh token. **Response 200.**

---

## Projects

### GET /projects
Returns all projects for the authenticated user.

### POST /projects
```json
{ "name": "My App", "description": "Mobile app strings", "sourceLanguage": "en", "targetLanguages": ["fr", "de", "es"] }
```

### GET /projects/:id

### PATCH /projects/:id
```json
{ "name": "Updated Name" }
```

### DELETE /projects/:id

---

## Translations

### GET /projects/:projectId/translations
Query params: `?language=fr&page=1&limit=50`

### POST /projects/:projectId/translations
```json
{ "key": "welcome.title", "value": "Welcome to Transly", "language": "en" }
```

### PATCH /projects/:projectId/translations/:id
```json
{ "value": "Bienvenue sur Transly" }
```

### DELETE /projects/:projectId/translations/:id

---

## Orders

### GET /orders

### POST /orders
```json
{ "projectId": "uuid", "sourceLanguage": "en", "targetLanguages": ["fr"], "wordCount": 500, "dueDate": "2024-12-31" }
```

### GET /orders/:id

### PATCH /orders/:id/status
```json
{ "status": "completed" }
```

---

## Billing

### GET /billing/subscription
Returns current subscription and plan limits.

### POST /billing/checkout
```json
{ "priceId": "price_xxx", "successUrl": "https://transly.app/billing", "cancelUrl": "https://transly.app/billing" }
```
**Response 200:** `{ "url": "https://checkout.stripe.com/..." }`

### POST /billing/portal
Returns Stripe Customer Portal URL.

### POST /billing/webhook
Stripe webhook endpoint — use raw body. Verified via `STRIPE_WEBHOOK_SECRET`.

---

## Users

### GET /users/me

### PATCH /users/me
```json
{ "name": "Jane Smith", "avatar": "https://..." }
```

### DELETE /users/me

---

## Health

### GET /health
**Response 200:** `{ "status": "ok", "postgres": "up", "redis": "up" }`

---

## Error Format

```json
{
  "statusCode": 400,
  "message": "Validation failed",
  "errors": [{ "field": "email", "message": "must be a valid email" }],
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/auth/signup"
}
```
