# Architecture Change: Next.js → Fastify Client-Server

## What Changed

Successfully converted the monorepo from having duplicate tRPC servers to a proper client-server architecture where **Next.js calls Fastify**.

## Before: Duplicate Servers
```
Next.js (port 3000) → Next.js tRPC Server → Database
Fastify (port 3001) → Fastify tRPC Server → Database (unused)
```

## After: Client-Server Architecture
```
Next.js Frontend (port 3000) → HTTP calls → Fastify API Server (port 3001) → Database
```

## Changes Made

### 1. **Removed Next.js Server Components**
- ❌ Deleted `apps/web/src/app/api/` (Next.js tRPC routes)
- ❌ Deleted `apps/web/src/server/` (Next.js tRPC server code)
- ❌ Removed `@prisma/client` from web app dependencies

### 2. **Reconfigured Next.js as tRPC Client**
- ✅ Updated `apps/web/src/trpc/react.tsx` to call `http://localhost:3001/trpc`
- ✅ Updated `apps/web/src/trpc/server.tsx` to use `createTRPCProxyClient`
- ✅ Changed imports from local server to shared package

### 3. **Centralized Database Operations**
- ✅ Only Fastify server handles database operations
- ✅ All database scripts now run through API workspace
- ✅ Simplified dependency management

### 4. **Updated Documentation**
- ✅ Updated `MONOREPO.md` with new architecture flow
- ✅ Updated `CLAUDE.md` with correct file paths and roles
- ✅ Added architecture diagrams and explanations

## Benefits

1. **🎯 Clear Separation**: Frontend vs Backend responsibilities
2. **🔄 No Duplication**: Single tRPC server handling all API calls
3. **🚀 Scalable**: Easy to deploy web and API separately
4. **🛡️ Secure**: Database access only through API server
5. **📦 Cleaner**: Reduced dependencies in frontend

## Development Usage

```bash
# Start both (API server must be running for web app to work)
npm run dev

# Start individually
npm run dev:api    # Start API server first
npm run dev:web    # Start web app (requires API server)

# Database operations (handled by API server)
npm run db:generate
npm run db:push
npm run db:studio
```

## Key Files

- **Client Config**: `apps/web/src/trpc/react.tsx` → `http://localhost:3001/trpc`
- **Server Config**: `apps/api/src/server.ts` → Fastify + tRPC
- **Shared Routers**: `packages/shared/src/routers/` → Used by both
- **Database**: `packages/shared/prisma/schema.prisma` → Used by API only

The architecture is now properly separated with Next.js as a pure frontend client calling the Fastify API server!