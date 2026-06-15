# Backend — Dolcegel API

NestJS + PostgreSQL. All’avvio viene applicata una **migration idempotente** (rimozione tabella legacy `courses` se presente, creazione `categories` / `products`, seed iniziale).

## Prerequisiti

- Node.js, npm, Docker (opzionale) o PostgreSQL locale

## Variabili d’ambiente (`backend/.env`)

```env
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/DATABASE
ADMIN_PASSWORD=la-tua-password-staff
AUTH_JWT_SECRET=stringa-lunga-casuale-per-firmare-i-token
```

In assenza di `ADMIN_PASSWORD` il backend usa `dolcegel-dev` (solo per sviluppo).

## Sviluppo

Due terminali nella cartella `backend`:

```bash
npm install
npm run build    # tsc in watch → dist/
npm run start    # node --watch dist/main.js — porta 8000
```

## Endpoint principali

- `GET /` — messaggio di benvenuto API
- `GET /products` — prodotti disponibili in vetrina (`available = true`)
- `GET /products/:id` — dettaglio (solo se disponibile)
- `GET /categories` — categorie ordinate
- `POST /auth/login` — body JSON `{ "password": "..." }` → `{ "access_token": "..." }`
- `GET|POST|PATCH|DELETE /admin/products` e `/admin/products/:id` — CRUD (header `Authorization: Bearer <token>`)
- `GET|POST|PATCH|DELETE /admin/categories` e `/admin/categories/:id` — CRUD categorie (stesso token)

CORS: origini `http://localhost:*` e `http://127.0.0.1:*` (qualsiasi porta, per Vite).

## Test

```bash
npm test
```

## Lint / format

```bash
npm run lint
npm run format
```
