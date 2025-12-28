# Node Express Clean Boilerplate

[![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Bun](https://img.shields.io/badge/Bun-1.0+-000000?logo=bun&logoColor=white)](https://bun.sh/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-5.x-2D3748?logo=prisma&logoColor=white)](https://prisma.io/)

A production-ready **Express.js boilerplate** with clean architecture, JWT authentication, and Prisma ORM.

---

## ✨ Features

- **Runtime**: Node.js 18+ and Bun support
- **Authentication**: JWT access/refresh tokens, password reset
- **Authorization**: Role-based access control (RBAC)
- **Database**: Prisma ORM with MySQL & PostgreSQL
- **Validation**: Zod schema validation with sanitization
- **Error Handling**: Custom AppError with HTTP status codes
- **Logging**: Winston with file logs + Seq GUI (production)
- **Security**: Helmet, CORS, rate limiting (proxy-aware)
- **Monitoring**: Prometheus metrics, health checks

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install                   # Node.js
bun install                   # Bun

# Setup database
npm run db:use:mysql          # Choose MySQL or PostgreSQL
npm run prisma:migrate        # New database
# OR
npm run prisma:pull           # Existing database
npm run prisma:generate

# Run server
npm run dev                   # Node.js Development
npm run bun:dev               # Bun Development
```

Server runs at: **http://localhost:3000**

---

## 📁 Project Structure

```
├── src/
│   ├── controllers/     # Route handlers
│   ├── middlewares/     # Express middlewares
│   ├── models/          # Prisma client
│   ├── repositories/    # Data access layer
│   ├── services/        # Business logic
│   ├── validations/     # Zod schemas
│   └── utils/           # Utilities (logger, appError, etc.)
├── prisma/
│   ├── schema.prisma    # Active schema
│   ├── mysql/           # MySQL template
│   └── postgresql/      # PostgreSQL template
├── logs/                # Log files (auto-created)
```

---

## 🏗️ Architecture

```
Controllers → Services → Repositories → Models/Prisma → Database
```

| Layer            | Responsibility                       |
| ---------------- | ------------------------------------ |
| **Controllers**  | HTTP requests, validation, responses |
| **Services**     | Business logic, transactions         |
| **Repositories** | Database queries (ORM + raw SQL)     |
| **Models**       | Prisma client                        |

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint                      | Description    |
| ------ | ----------------------------- | -------------- |
| POST   | `/api/v1/auth/register`       | Register       |
| POST   | `/api/v1/auth/login`          | Login          |
| POST   | `/api/v1/auth/refresh`        | Refresh tokens |
| POST   | `/api/v1/auth/logout`         | Logout         |
| POST   | `/api/v1/auth/reset-password` | Reset password |

### Users (CRUD)

| Method | Endpoint                  | Description                    | Auth  |
| ------ | ------------------------- | ------------------------------ | ----- |
| GET    | `/api/v1/users`           | Get all                        | Admin |
| GET    | `/api/v1/users/:id`       | Get by ID                      | User  |
| POST   | `/api/v1/users`           | Create                         | Admin |
| PUT    | `/api/v1/users/:id`       | Update                         | Admin |
| DELETE | `/api/v1/users/:id`       | Delete                         | Admin |
| POST   | `/api/v1/users/with-role` | Create with role (transaction) | Admin |

---

## �️ Error Handling

Custom `AppError` class with HTTP status codes:

```javascript
const appError = require("../utils/appError");

throw appError.notFound("User not found"); // 404
throw appError.conflict("Email exists"); // 409
throw appError.unauthorized("Invalid token"); // 401
throw appError.badRequest("Invalid input"); // 400
```

---

## ✅ Validation

Zod schemas with sanitization:

```javascript
// Email: lowercase, trimmed
// Password: min 8 chars, 1 upper, 1 lower, 1 number
// All inputs validated before reaching service layer
```

---

## 📝 Logging

Winston logger with multiple outputs:

| Output              | Description                |
| ------------------- | -------------------------- |
| Console             | Pretty (dev) / JSON (prod) |
| `logs/combined.log` | All logs                   |
| `logs/error.log`    | Errors only                |
| Seq (production)    | GUI log viewer             |

**Seq Setup (production):**

```bash
docker run -d --name seq -p 5341:80 datalust/seq
# Add to .env: SEQ_SERVER_URL=http://localhost:5341
```

---

## 🔒 Rate Limiting

Global rate limiting (proxy-aware):

```env
RATE_LIMIT_MAX=100           # Max requests
RATE_LIMIT_WINDOW_MS=900000  # 15 minutes
TRUST_PROXY=1                # Enable behind Nginx
```

---

## 📜 Scripts

| Script      | Description           |
| ----------- | --------------------- |
| `dev`       | Development (nodemon) |
| `start`     | Production            |
| `test`      | Run tests             |
| `bun:dev`   | Development (Bun)     |
| `bun:start` | Production (Bun)      |

### Database

| Script            | Description          |
| ----------------- | -------------------- |
| `db:use:mysql`    | Switch to MySQL      |
| `db:use:pg`       | Switch to PostgreSQL |
| `prisma:migrate`  | New database         |
| `prisma:pull`     | Existing database    |
| `prisma:generate` | Generate client      |
| `prisma:studio`   | Open Studio          |

---

## ⚙️ Environment Variables

```env
# Server
PORT=3000
NODE_ENV=development
CORS_ORIGIN=*
TRUST_PROXY=1                # Enable behind proxy

# Database
DATABASE_URL=mysql://root:password@localhost:3306/mydb

# JWT
JWT_SECRET=your-secret-key
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d

# Rate Limiting
RATE_LIMIT_MAX=100
RATE_LIMIT_WINDOW_MS=900000

# Logging (production)
LOG_LEVEL=info
SEQ_SERVER_URL=http://localhost:5341
SEQ_API_KEY=your-api-key
```

---

## 🐳 Docker

```bash
# Node.js
docker build -f Dockerfile.node -t app .
docker run -p 3000:3000 --env-file .env app

# Bun
docker build -f Dockerfile.bun -t app .
```

---

## 📄 License

MIT License
