# Database Setup Guide

This project supports **PostgreSQL** and **MySQL** databases.

---

## Quick Start

### Step 1: Choose Your Database

Copy the boilerplate schema for your database:

```bash
# For MySQL
npm run db:use:mysql

# For PostgreSQL
npm run db:use:pg
```

This copies the template from `prisma/mysql/` or `prisma/postgresql/` to `prisma/schema.prisma`.

### Step 2: Configure Connection

Edit `.env` with your database URL:

```bash
# Copy example
copy .env.mysql.example .env
```

```env
# MySQL
DATABASE_URL="mysql://user:password@localhost:3306/mydb"

# PostgreSQL
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
```

### Step 3: Setup Database

**Option A: New Database (Migrations)**

```bash
npm run prisma:migrate
npm run prisma:generate
```

**Option B: Existing Database (Pull Schema)**

```bash
npm run prisma:pull
npm run prisma:generate
```

---

## NPM Scripts

| Command           | Description                     |
| ----------------- | ------------------------------- |
| `db:use:mysql`    | Switch to MySQL schema          |
| `db:use:pg`       | Switch to PostgreSQL schema     |
| `prisma:migrate`  | Run migrations (new database)   |
| `prisma:pull`     | Pull schema (existing database) |
| `prisma:generate` | Generate Prisma client          |
| `prisma:studio`   | Open Prisma Studio              |

---

## Folder Structure

```
prisma/
├── schema.prisma      ← Active schema (used by Prisma)
├── mysql/
│   └── schema.prisma  ← MySQL template
└── postgresql/
    └── schema.prisma  ← PostgreSQL template
```

---

## Using Raw SQL

```javascript
const { prisma } = require("../models");

// SELECT
const users = await prisma.$queryRaw`SELECT * FROM users`;

// With parameters
const user = await prisma.$queryRaw`SELECT * FROM users WHERE id = ${id}`;

// UPDATE/DELETE
await prisma.$executeRaw`UPDATE users SET name = ${name} WHERE id = ${id}`;
```
