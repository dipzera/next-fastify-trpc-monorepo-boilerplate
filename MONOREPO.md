# Next.js + Node.js/Fastify Monorepo

This monorepo contains a Next.js web application that calls a Node.js/Fastify API server. Both share tRPC routers through a shared package, with the Next.js app acting as a client to the Fastify server.

## Architecture Flow

```
Next.js Frontend (port 3000) → HTTP calls → Fastify API Server (port 3001) → Database
```

The Next.js app makes HTTP requests to the Fastify server's tRPC endpoints, providing clean separation between frontend and backend concerns.

## Structure

```
├── apps/
│   ├── web/          # Next.js application
│   └── api/          # Node.js/Fastify API server
├── packages/
│   └── shared/       # Shared tRPC routers, types, and Prisma schema
│       ├── src/      # TypeScript source files
│       └── prisma/   # Database schema and migrations
└── package.json      # Root workspace configuration
```

## Development

### Environment Setup
Copy the example environment file and configure it:
```bash
cp .env.example .env
# Edit .env with your actual values
```

### Start both applications
```bash
npm run dev
```

### Start individual applications
```bash
# Web app only (Next.js)
npm run dev:web

# API server only (Fastify)
npm run dev:api
```

### Build
```bash
npm run build
```

### Type checking
```bash
npm run typecheck
```

## Applications

### Web App (Next.js)
- **Port**: 3000
- **Location**: `apps/web/`
- **Role**: Frontend client that calls the Fastify API server
- **Features**: Email interface, tRPC client (no database access)

### API Server (Fastify)
- **Port**: 3001
- **Location**: `apps/api/`
- **Role**: Backend server that handles all database operations
- **Database**: Uses Prisma with PostgreSQL
- **Features**: tRPC server, REST API capabilities

### Shared Package
- **Location**: `packages/shared/`
- **Exports**: tRPC routers, types, and utilities
- **Usage**: Imported by both web and API applications

## Database

The database schema is centralized in the shared package (`packages/shared/prisma/schema.prisma`) and used by the API server:

```bash
# Generate migrations
npm run db:generate

# Deploy migrations
npm run db:migrate

# Push schema changes
npm run db:push

# Open Prisma Studio
npm run db:studio
```

All database commands are handled by the API server and automatically reference the shared schema file.

## Environment Configuration

Each application has its own environment configuration with Zod validation:

- **Web Config**: `apps/web/src/env.js` - Next.js-specific T3 environment validation
- **API Config**: `apps/api/src/env.ts` - Node.js environment validation with dotenv

### Key Environment Variables

- `DATABASE_URL` - PostgreSQL connection string (API only)
- `API_PORT` - API server port (default: 3002)
- `NODE_ENV` - Runtime environment
- `NEXT_PUBLIC_API_URL` - Client-side API URL for Next.js (default: http://localhost:3002)

## Key Features

1. **Client-Server Architecture**: Next.js frontend calls Fastify backend API
2. **Shared tRPC Routers**: Both applications use the same tRPC routers from the shared package
3. **Centralized Database Schema**: Single Prisma schema managed by the API server
4. **Environment Configuration**: Separate environment validation for each application
5. **Type Safety**: Full TypeScript support across all packages
6. **Separation of Concerns**: Frontend handles UI, backend handles data and business logic
7. **Monorepo Benefits**: Shared dependencies, consistent tooling, and simplified development
8. **Scalable Architecture**: Easy to add new applications or packages