# Environment Setup Guide

## Quick Start

1. **Start PostgreSQL in Docker:**

   ```bash
   docker-compose up -d
   ```

   This will start PostgreSQL on port 5432 with:
   - Username: `postgres`
   - Password: `postgres`
   - Database: `tan_manual_j`

2. **Copy the example environment file (if not already done):**

   ```bash
   cp .env.example .env
   ```

   The `.env` file is already configured for Docker PostgreSQL.

3. **Verify database is running:**

   ```bash
   docker-compose ps
   # Should show postgres service as "Up"
   ```

4. **Run database migrations:**

   ```bash
   pnpm db:push
   # or
   pnpm db:migrate
   ```

5. **Generate Prisma client:**

   ```bash
   pnpm db:generate
   ```

6. **Seed the database (optional):**

   ```bash
   pnpm db:seed
   ```

7. **Start the development server:**

   ```bash
   pnpm dev
   ```

## Docker Commands

- **Start PostgreSQL:** `docker-compose up -d`
- **Stop PostgreSQL:** `docker-compose down`
- **View logs:** `docker-compose logs -f postgres`
- **Reset database:** `docker-compose down -v` (removes volumes)

## Required Variables

### DATABASE_URL

PostgreSQL connection string:

```
postgresql://username:password@localhost:5432/tan_manual_j?schema=public
```

### BETTER_AUTH_SECRET

Generate a secure random secret:

```bash
openssl rand -base64 32
```

### BETTER_AUTH_URL

Your application URL:

- Development: `http://localhost:3000`
- Production: `https://yourdomain.com`

## Optional Variables

All other variables are optional and can be left uncommented with default values or commented out.

## Troubleshooting

- **Database connection errors**: Verify PostgreSQL is running and DATABASE_URL is correct
- **Auth errors**: Ensure BETTER_AUTH_SECRET is at least 32 characters
- **Port conflicts**: Change port in vite.config.ts if 3000 is in use
