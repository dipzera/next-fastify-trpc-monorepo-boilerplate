# Next.js + Fastify + tRPC Monorepo Boilerplate

A modern full-stack TypeScript monorepo featuring Next.js web application communicating with a Fastify API server through type-safe tRPC routes. Built with the T3 Stack architecture and modern tooling.

> 🙏 **Built on top of the amazing [T3 Stack](https://create.t3.gg/)** - This boilerplate extends the T3 philosophy of type safety and developer experience to a monorepo architecture with a dedicated Fastify backend. Huge thanks to the T3 team for pioneering the modern TypeScript stack!

## 🏗️ Architecture

This monorepo consists of three main packages:

- **`apps/web`** - Next.js 15 web application with App Router
- **`apps/api`** - Fastify server with tRPC integration
- **`packages/shared`** - Shared tRPC routers, schemas, and business logic

## 🚀 Tech Stack

- **Frontend**: [Next.js 15](https://nextjs.org) with App Router and React Server Components
- **Backend**: [Fastify](https://fastify.dev) high-performance web server
- **API**: [tRPC](https://trpc.io) for end-to-end type safety
- **Database**: [Drizzle ORM](https://orm.drizzle.team) with PostgreSQL
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Language**: [TypeScript](https://typescriptlang.org) with strict configuration
- **Environment**: [T3 Env](https://env.t3.gg/) for validated environment variables

## 📁 Project Structure

```
apps/
├── web/                    # Next.js web application
│   ├── .env               # Web app environment variables
│   └── src/
│       ├── app/           # App Router pages and layouts
│       ├── trpc/          # tRPC client configuration
│       └── env.js         # T3 environment validation
├── api/                   # Fastify API server
│   ├── .env               # API server environment variables
│   ├── drizzle.config.ts  # Drizzle configuration
│   ├── start-database.sh  # Database setup script
│   └── src/
│       ├── db.ts          # Database connection
│       ├── env.ts         # T3 environment validation
│       └── server.ts      # Fastify server setup
packages/
└── shared/                # Shared code between apps
    └── src/
        ├── db/            # Drizzle schema definitions
        ├── routers/       # tRPC router definitions
        ├── services/      # Business logic services
        └── types.ts       # Shared TypeScript types
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Docker (for PostgreSQL database)

### 1. Environment Setup

Create environment files for each application:

**`apps/api/.env`**:
```bash
DATABASE_URL="postgresql://postgres:password@localhost:5432/monorepo_db"
NODE_ENV="development"
API_PORT=3002
```

**`apps/web/.env`**:
```bash
NODE_ENV="development"
PORT=3000
API_URL="http://localhost:3002"
NEXT_PUBLIC_API_URL="http://localhost:3002"
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start Database

```bash
cd apps/api
./start-database.sh
```

### 4. Setup Database Schema

```bash
npm run db:push
```

### 5. Start Development Servers

```bash
# Start both web and API servers
npm run dev

# Or start individually:
npm run dev:web    # Next.js on port 3000
npm run dev:api    # Fastify on port 3002
```

## 📝 Available Scripts

### Root Level Commands

```bash
npm run dev              # Start both web and API servers
npm run dev:web          # Start Next.js web app only
npm run dev:api          # Start Fastify API server only
npm run build           # Build all applications
npm run typecheck       # Run TypeScript type checking
npm run check           # Run Biome linting and formatting checks
npm run check:fix       # Run Biome checks with auto-fix
npm run lint            # Run Biome linting only
npm run lint:fix        # Run Biome linting with auto-fix
npm run format:check    # Check code formatting
npm run format:write    # Auto-format code
```

### Database Commands

```bash
npm run db:push         # Push schema changes to database
npm run db:generate     # Generate migrations
npm run db:migrate      # Run migrations
npm run db:studio       # Open Drizzle Studio
```

## 🗃️ Database

This project uses **Drizzle ORM** with PostgreSQL for data persistence:

- **Fast & Lightweight** - Minimal runtime overhead
- **Type-safe** - Full TypeScript integration
- **SQL-like API** - Familiar and predictable queries
- **Simple Migrations** - Push schema changes directly

### Schema Definition

Database schemas are defined in TypeScript:

```typescript
// packages/shared/src/db/schema.ts
export const posts = pgTable("Post", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});
```

### Working with the Database

```bash
# Start local PostgreSQL container
cd apps/api && ./start-database.sh

# Push schema changes to database
npm run db:push

# Open database studio
npm run db:studio
```

## 🚀 Code Quality

This project uses **Biome** for unified linting and formatting:

- **Fast & Unified** - Single tool for linting and formatting
- **Zero Configuration** - Works out of the box with sensible defaults
- **TypeScript Support** - Full TypeScript integration
- **Import Sorting** - Automatic import organization

### Code Quality Commands

```bash
# Check everything (linting + formatting + TypeScript)
npm run check

# Auto-fix issues
npm run check:fix

# Linting only
npm run lint            # Check for issues
npm run lint:fix        # Fix issues automatically

# Formatting only
npm run format:check    # Check formatting
npm run format:write    # Auto-format files
```

### Workspace-Specific Commands

```bash
# Run checks in specific workspace
npm run check --workspace=web
npm run check --workspace=api
npm run check --workspace=shared
```

## 🔧 Environment Configuration

Each application has its own environment validation using T3 Env:

- **Separate `.env` files** for clean separation of concerns
- **Runtime validation** with Zod schemas
- **Type-safe access** to environment variables
- **Default values** for development

## 🎯 API Design

The API uses tRPC for type-safe communication:

```typescript
// Shared router definition
export const postRouter = createTRPCRouter({
  hello: publicProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input }) => ({
      greeting: `Hello ${input.text}`,
    })),
  
  create: publicProcedure
    .input(z.object({ name: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Business logic in service layer
      const postService = new PostService(ctx.db);
      return await postService.createPost(input);
    }),
});
```

## 🏃‍♂️ Development Workflow

1. **Schema Changes**: Modify `packages/shared/src/db/schema.ts`
2. **Push to Database**: Run `npm run db:push`
3. **Update Services**: Add business logic in `packages/shared/src/services/`
4. **Add tRPC Routes**: Create new routes in `packages/shared/src/routers/`
5. **Type Safety**: TypeScript ensures end-to-end type safety automatically

## 📚 Learn More

- [T3 Stack](https://create.t3.gg/) - The foundation this boilerplate is built upon
- [Next.js Documentation](https://nextjs.org/docs)
- [Fastify Documentation](https://fastify.dev/docs/)
- [tRPC Documentation](https://trpc.io/docs)
- [Drizzle ORM Documentation](https://orm.drizzle.team/docs)

## 🚀 Deployment

This monorepo is designed for flexible deployment:

- **Web App**: Deploy to Vercel, Netlify, or any static hosting
- **API Server**: Deploy to Railway, Render, or containerized platforms
- **Database**: Use any PostgreSQL provider (Neon, Supabase, etc.)

Update the environment variables in each application for production deployment.
