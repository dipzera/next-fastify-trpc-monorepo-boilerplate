# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a monorepo with a Next.js web application that calls a Node.js/Fastify API server. Both share tRPC routers through a shared package. Built with the T3 Stack, featuring:
- **Next.js 15** with App Router and React Server Components
- **tRPC** for type-safe API routes
- **Prisma** with PostgreSQL for data persistence
- **Tailwind CSS** for styling
- **TypeScript** for type safety
- **T3 Environment Variables** for configuration validation

## Common Development Commands

```bash
# Development
npm run dev              # Start both web and API servers
npm run dev:web          # Start Next.js web app only
npm run dev:api          # Start Fastify API server only
npm run build           # Build all applications
npm run start           # Start production server

# Database
npm run db:generate     # Generate and run migrations (dev)
npm run db:migrate      # Deploy migrations (production)
npm run db:push         # Push schema changes directly to database
npm run db:studio       # Open Prisma Studio

# Code Quality
npm run lint            # Run ESLint
npm run lint:fix        # Run ESLint with auto-fix
npm run typecheck       # Run TypeScript type checking
npm run check           # Run both linting and type checking

# Formatting
npm run format:check    # Check code formatting
npm run format:write    # Auto-format code

# Database Setup
./apps/api/start-database.sh     # Start local PostgreSQL container
```

## Architecture

### Database Layer
- **Prisma ORM** with PostgreSQL
- Main models: `Mail` (email data) and `Post` (sample T3 model)
- Database connection via `apps/api/src/db.ts` (API server only)
- Schema in `packages/shared/prisma/schema.prisma`

### API Layer
- **tRPC** for type-safe API routes
- Shared routers in `packages/shared/src/routers/`
- Fastify API server in `apps/api/src/server.ts`
- tRPC configuration in `packages/shared/src/trpc.ts`
- Next.js acts as tRPC client calling the Fastify server

### Frontend Architecture (Web App)
- **Next.js App Router** with layout-based routing
- Main mail interface at `/mail` route
- React components in `apps/web/src/app/_components/`
- tRPC client setup in `apps/web/src/trpc/`

### Mail Feature Structure
- Mail page: `apps/web/src/app/mail/page.tsx`
- Mail layout: `apps/web/src/app/mail/layout.tsx`
- Mail components: `apps/web/src/app/mail/_components/`
- Modal routing: `apps/web/src/app/mail/@modal/`

## Environment Setup

Environment variables are validated separately for each application:
- **Web**: `apps/web/src/env.js` - Next.js-specific T3 env validation
- **API**: `apps/api/src/env.ts` - Node.js environment validation with dotenv

Key variables:
- `DATABASE_URL` - PostgreSQL connection string (API only)
- `API_PORT` - API server port (default: 3002)
- `NEXT_PUBLIC_API_URL` - Client-side API URL (default: http://localhost:3002)
- `NODE_ENV` - Runtime environment

## Development Workflow

1. **Environment Setup**: Copy `.env.example` to `.env` and configure variables
2. **Database Setup**: Run `./apps/api/start-database.sh` to start PostgreSQL container
3. **Schema Changes**: Modify `packages/shared/prisma/schema.prisma` then run `npm run db:generate`
4. **API Development**: Add new tRPC routers in `packages/shared/src/routers/`
5. **Frontend Development**: Use RSC pattern with tRPC for data fetching
6. **Code Quality**: Always run `npm run check` before committing

## Key Files

### Web App (Next.js)
- `apps/web/src/trpc/` - tRPC client configuration
- `apps/web/src/env.js` - Environment variable validation

### API Server (Fastify)
- `apps/api/src/server.ts` - Fastify server with tRPC integration
- `apps/api/src/db.ts` - Database connection
- `apps/api/src/env.ts` - Environment validation

### Shared Package
- `packages/shared/src/routers/` - Shared tRPC routers
- `packages/shared/src/trpc.ts` - Shared tRPC configuration
- `packages/shared/prisma/schema.prisma` - Database schema