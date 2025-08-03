# Environment Configuration Migration

## Changes Made

Successfully moved and centralized environment configuration from `apps/web/src/env.js` to a shared system.

## New Structure

### 1. **Shared Base Configuration**
- **File**: `packages/shared/src/env.ts`
- **Purpose**: Base environment schema with common variables
- **Used by**: API server directly, Web app for server-side calls

```typescript
// Environment variables with defaults
- DATABASE_URL: Required PostgreSQL connection string
- NODE_ENV: development/test/production (default: development)
- API_URL: API server URL (default: http://localhost:3001)
- API_PORT: API server port (default: 3001)
- WEB_PORT: Web app port (default: 3000)
```

### 2. **Next.js-Specific Configuration**
- **File**: `apps/web/src/env.js`
- **Purpose**: T3 env validation for Next.js with client/server separation
- **Used by**: Next.js app for both client and server-side

```javascript
// Server-side only
- API_URL: API server URL for server-side calls
- NODE_ENV: Runtime environment

// Client-side (prefixed with NEXT_PUBLIC_)
- NEXT_PUBLIC_API_URL: API server URL for client-side calls
```

### 3. **Environment File**
- **File**: `.env.example` (copy to `.env`)
- **Purpose**: Documents all required environment variables
- **Used by**: Both applications

## Usage Examples

### API Server (Fastify)
```typescript
import { env } from "shared";

// Uses shared environment directly
server.listen({ port: env.API_PORT });
console.log(`Server listening on ${env.API_URL}`);
```

### Web App (Next.js)
```typescript
import { env } from "~/env";

// Server-side: Uses API_URL
const serverClient = createTRPCProxyClient({
  url: `${env.API_URL}/trpc`
});

// Client-side: Uses NEXT_PUBLIC_API_URL
const clientUrl = env.NEXT_PUBLIC_API_URL;
```

## Benefits

1. **🎯 Centralized Configuration**: Single source of truth for environment schema
2. **🔒 Type Safety**: Full TypeScript validation for all environment variables
3. **🌐 Multi-Environment**: Works for both Next.js and Node.js applications
4. **📝 Documentation**: Clear .env.example with all required variables
5. **🔄 Consistency**: Same environment variables across all applications
6. **⚡ Flexibility**: App-specific overrides when needed

## Migration Steps Completed

1. ✅ Created shared environment schema in `packages/shared/src/env.ts`
2. ✅ Updated shared package exports to include environment
3. ✅ Created Next.js-specific environment configuration
4. ✅ Updated web app tRPC clients to use environment variables
5. ✅ Updated API server to use shared environment
6. ✅ Created comprehensive .env.example file
7. ✅ Updated documentation with environment setup

## Development Usage

```bash
# 1. Copy environment example
cp .env.example .env

# 2. Edit .env with your values
# DATABASE_URL="postgresql://..."
# API_URL="http://localhost:3001"
# NEXT_PUBLIC_API_URL="http://localhost:3001"

# 3. Start development
npm run dev
```

The environment configuration is now centralized and properly typed across the entire monorepo!