# FinEdge — Personal Finance Tracker API

A production-ready RESTful backend for tracking income, expenses, budgets, and financial insights. Built with Node.js, Express, and `fs/promises` JSON file persistence following MVC architecture.

---

## Features

- **User Auth** — Register, login, JWT-protected routes
- **Transactions CRUD** — Income/expense tracking with category and date filters
- **Analytics Summary** — Total income, expenses, balance, category breakdown, monthly trends
- **AI-style Savings Tips** — Rule-based spending advice from your transaction history
- **Auto-categorization** — Keywords in description automatically map to a category
- **TTL Cache** — `/summary` responses cached in-memory to avoid recomputation
- **Rate Limiter** — IP-based in-memory rate limiting
- **Custom Middleware** — Request logger, input validators, global error handler
- **Custom Error Classes** — `AppError` for clean, consistent error responses
- **Test Suite** — 28 tests across 5 test files using Jest + Supertest

---

## Tech Stack

| Layer | Choice |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Persistence | `fs/promises` (JSON files) |
| Config | dotenv |
| Testing | Jest + Supertest |
| ID Generation | uuid |

## Project Structure

```
finedge/
├── src/
│   ├── config/
│   │   └── env.js                  # Centralised env variables
│   ├── controllers/
│   │   ├── user.controller.js
│   │   ├── transaction.controller.js
│   │   └── summary.controller.js
│   ├── middlewares/
│   │   ├── auth.middleware.js       # JWT protect guard
│   │   ├── logger.middleware.js     # Colour-coded request logger
│   │   ├── validate.middleware.js   # Input validators
│   │   ├── rateLimiter.middleware.js
│   │   └── errorHandler.middleware.js
│   ├── models/
│   │   ├── User.js                  # User factory + schema
│   │   └── Transaction.js           # Transaction factory + enums
│   ├── routes/
│   │   ├── user.routes.js
│   │   ├── transaction.routes.js
│   │   └── summary.routes.js
│   ├── services/
│   │   ├── userService.js           # Auth + user business logic
│   │   ├── transactionService.js    # Transaction CRUD logic
│   │   ├── summaryService.js        # Analytics, tips, auto-categorize
│   │   └── cacheService.js          # In-memory TTL cache singleton
│   ├── utils/
│   │   ├── AppError.js              # Custom error class
│   │   └── fileStore.js             # fs/promises JSON read/write helpers
│   └── app.js                       # Express app + server entry point
├── data/
│   ├── users.json                   # Persisted users
│   └── transactions.json            # Persisted transactions
├── tests/
│   ├── health.test.js
│   ├── users.test.js
│   ├── transactions.test.js
│   ├── summary.test.js
│   └── cache.test.js
├── .env.example
├── .gitignore
└── package.json

## Setup & Installation

```bash
# 1. Clone the repository
git clone https://github.com/<your-username>/finedge.git
cd finedge

# 2. Install dependencies
npm install

# 3. Create environment file
cp .env.example .env
# Edit .env and set your JWT_SECRET

# 4. Start development server
npm run dev

# 5. Verify server is running
curl http://localhost:3000/health
```

---

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `PORT` | `3000` | Server port |
| `JWT_SECRET` | — | Secret for signing JWTs (required) |
| `JWT_EXPIRES_IN` | `7d` | JWT expiry duration |
| `CACHE_TTL_MS` | `60000` | Summary cache TTL in milliseconds |
| `RATE_LIMIT_WINDOW_MS` | `60000` | Rate limit window in ms |
| `RATE_LIMIT_MAX_REQUESTS` | `30` | Max requests per window per IP |
| `DATA_DIR` | `./data` | JSON persistence directory |

All routes require `Authorization: Bearer <token>`

| Method | Route | Description |
|---|---|---|
| POST | `/transactions` | Add income/expense |
| GET | `/transactions` | List all (with optional filters) |
| GET | `/transactions/:id` | View single transaction |
| PATCH | `/transactions/:id` | Update transaction |
| DELETE | `/transactions/:id` | Delete transaction |

### Users
| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/users` | No | Register a new user |
| POST | `/users/login` | No | Login and get JWT |
| GET | `/users/me` | Yes | Get current user profile |

## Running Tests

npm test

## Test coverage:

| File | Tests |
|---|---|
| `health.test.js` | /health 200, 404 for unknown routes |
| `users.test.js` | Register, duplicate email, validation, login, wrong password |
| `transactions.test.js` | Full CRUD, auth guard, filters, 404 after delete |
| `summary.test.js` | Totals, cache hit, auth guard |
| `cache.test.js` | Set/get, TTL expiry, prefix invalidation, flush |


## Design Decisions

**MVC Architecture** — Routes → Controllers → Services → Utils. Controllers are thin; all business logic lives in services.

**fs/promises persistence** — Every read/write uses async `fs.readFile` / `fs.writeFile`. No external database required.

**AppError class** — All operational errors extend `AppError` with a `statusCode` and `isOperational` flag. The global error handler formats these uniformly.

**CacheService singleton** — A single `Map`-backed instance with TTL expiry. Exported as a module singleton so the same instance is shared across the app.

**JWT mock auth** — Tokens are signed on register/login and verified by the `protect` middleware. No refresh token flow; the mock is intentionally simple as per the assignment scope.

---

## Author

**Gaurav Sinha**

## Test Added

![alt text](image.png)