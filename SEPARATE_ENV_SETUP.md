# Separate Environment Configuration Setup

## Changes Made

Successfully implemented separate environment configurations for web and API applications, each with their own Zod validation.

## Architecture

### Web App Environment (`apps/web/src/env.js`)
- **Framework**: T3 environment validation for Next.js
- **Validation**: Zod schema with client/server separation
- **Variables**:
  - `API_URL` - Server-side API URL (default: http://localhost:3002)
  - `NEXT_PUBLIC_API_URL` - Client-side API URL (default: http://localhost:3002)
  - `NODE_ENV` - Runtime environment

### API Server Environment (`apps/api/src/env.ts`)
- **Framework**: Node.js with dotenv for .env file loading
- **Validation**: Zod schema for required variables
- **Variables**:
  - `DATABASE_URL` - PostgreSQL connection string (required)
  - `API_PORT` - Server port (default: 3002)
  - `NODE_ENV` - Runtime environment

## Implementation Details

### API Server Environment Loading
```typescript
import { z } from "zod";
import { config } from "dotenv";

// Load environment variables from .env file
config({ path: "../../.env" });

const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  API_PORT: z.coerce.number().default(3002),
});

export const env = envSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  NODE_ENV: process.env.NODE_ENV,
  API_PORT: process.env.API_PORT,
});
```

### Web App Environment (T3 Format)
```javascript
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    API_URL: z.string().url().default("http://localhost:3002"),
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  },
  client: {
    NEXT_PUBLIC_API_URL: z.string().url().default("http://localhost:3002"),
  },
  runtimeEnv: {
    API_URL: process.env.API_URL,
    NODE_ENV: process.env.NODE_ENV,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});
```

## Environment File (.env)
```bash
# Database (API only)
DATABASE_URL="postgresql://postgres:password@localhost:5432/next_mail"

# Environment
NODE_ENV="development"

# API Server Configuration
API_PORT=3002

# Web App Configuration
NEXT_PUBLIC_API_URL="http://localhost:3002"

# Development
SKIP_ENV_VALIDATION=false
```

## Benefits

1. **🎯 Separation of Concerns**: Each app manages its own environment
2. **🔒 Type Safety**: Full Zod validation for both applications
3. **📝 Clear Dependencies**: API needs DATABASE_URL, web app doesn't
4. **🌐 Flexibility**: Different frameworks can use different env patterns
5. **🔄 Maintainability**: Easy to add app-specific environment variables
6. **⚡ Performance**: No shared module loading unnecessary variables

## Development Workflow

1. **Setup Environment**: Copy `.env.example` to `.env` and configure values
2. **Start Development**: `npm run dev` starts both servers
3. **Access Applications**:
   - Web App: http://localhost:3000
   - API Server: http://localhost:3002

## Server Communication

```
Next.js Frontend (port 3000) → HTTP calls → Fastify API Server (port 3002) → Database
```

- **Client-side**: Web app uses `NEXT_PUBLIC_API_URL` for browser requests
- **Server-side**: Web app uses `API_URL` for server-side tRPC calls
- **API Server**: Uses `API_PORT` for server configuration

The architecture now has clean separation with each application managing its own environment validation while maintaining type safety across the entire monorepo!