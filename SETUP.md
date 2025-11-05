# Environment Setup Guide

## Quick Start

1. **Copy the example environment file:**
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env` and update these required variables:**
   - `DATABASE_URL`: Your PostgreSQL connection string
   - `BETTER_AUTH_SECRET`: A secure random string (at least 32 characters)
   - `BETTER_AUTH_URL`: Your application URL (default: http://localhost:3000)

3. **Set up PostgreSQL database:**
   ```bash
   # Create database (if using local PostgreSQL)
   createdb tan_manual_j
   
   # Or using psql:
   psql -U postgres -c "CREATE DATABASE tan_manual_j;"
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
