# Dolcegel

Pasticceria artigianale — vetrina digitale pubblica e area **admin** per gestire prodotti e categorie.

## Struttura

- `backend/` — API NestJS + PostgreSQL (`/products`, `/categories`, `/auth/login`, `/admin/...`)
- `TrainingExercise/` — Frontend React + Vite + RTK Query

## Avvio rapido

### Backend

1. PostgreSQL in esecuzione e variabili in `backend/.env`:

   - `DATABASE_URL` — connessione Postgres
   - `ADMIN_PASSWORD` — password per `POST /auth/login`
   - `AUTH_JWT_SECRET` — segreto per firmare i token (obbligatorio in produzione)

2. Due terminali in `backend/`:

   ```bash
   npm run build    # watch TypeScript → dist/
   npm run start    # server su http://0.0.0.0:8000
   ```

All’avvio viene eseguita una migration idempotente: tabella legacy `courses` rimossa se presente; create `categories` e `products` + seed di esempio.

### Frontend

```bash
cd TrainingExercise
npm install
npm run dev
```

Imposta `TrainingExercise/.env` con `VITE_API_BASE_URL=http://localhost:8000` (o l’URL del backend).

## API (REST)

| Metodo | Path | Auth |
|--------|------|------|
| GET | `/` | — |
| GET | `/products` | — (solo prodotti `available`) |
| GET | `/products/:id` | — |
| GET | `/categories` | — |
| POST | `/auth/login` | body `{ "password": "..." }` → `{ "access_token": "..." }` |
| GET/POST/PATCH/DELETE | `/admin/products`, `/admin/products/:id` | Bearer token |
| GET/POST/PATCH/DELETE | `/admin/categories`, `/admin/categories/:id` | Bearer token |

## Frontend

- `/` — vetrina pubblica (hero, filtri, schede prodotto)
- `/dolce/:id` — scheda dettaglio
- `/admin/login` — accesso staff
- `/admin/prodotti` — CRUD prodotti
- `/admin/categorie` — CRUD categorie

Link **Staff** in header → login admin. Password di default in dev: vedi `ADMIN_PASSWORD` nel `.env` del backend (`dolcegel-dev` se usi l’esempio).
