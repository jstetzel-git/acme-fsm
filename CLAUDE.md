# Acme Field Service Management API

## Project Overview
Enterprise field service management system for managing customers, locations,
work orders, technicians, schedules, and parts inventory.

## Stack
- Runtime: Node 20 / TypeScript (strict mode)
- Framework: Express.js
- Database: PostgreSQL via Prisma ORM
- Cache/Queue: Redis via ioredis + BullMQ
- Events: GCP Pub/Sub
- Secrets: GCP Secret Manager
- Hosting: GCP Cloud Run
- Testing: Vitest + Supertest
- Linting: ESLint (TypeScript strict)

## Commands
- `npm run dev`          Start dev server (port 3000)
- `npm run build`        Compile TypeScript
- `npm test`             Run all tests
- `npm run test:watch`   Watch mode
- `npm run test:coverage` Coverage report
- `npm run lint`         ESLint check
- `npm run lint:fix`     Auto-fix lint errors
- `npm run typecheck`    TypeScript type check
- `npm run db:generate`  Regenerate Prisma client
- `npm run db:migrate`   Run database migrations
- `npm run db:studio`    Open Prisma Studio

## Architecture
- `src/routes/`          Express route handlers (HTTP only, no business logic)
- `src/services/`        Business logic (no direct DB access)
- `src/repositories/`    All database access (Prisma only here)
- `src/middleware/`      Auth, validation, error handling, logging
- `src/lib/`             Shared utilities (errors, response, logger)
- `src/types/`           TypeScript interfaces and types
- `src/config/`          Environment config and GCP clients
- `src/jobs/`            BullMQ background job processors
- `src/events/`          GCP Pub/Sub publishers and subscribers
- `tests/unit/`          Unit tests mirroring src/ structure
- `tests/integration/`   Route integration tests
- `tests/fixtures/`      Shared test data factories

## Conventions
- No `any` types. Ever. Use `unknown` and narrow it.
- All errors thrown as `AppError` from `src/lib/errors.ts`
- All API responses shaped by `src/lib/response.ts`
- Zod schemas for ALL route input validation
- Routes call services. Services call repositories. Never skip layers.
- Every new service file must have a matching test file in tests/unit/services/
- Every new repository file must have a matching test file in tests/unit/repositories/
- Commit after every logical unit of work — don't batch unrelated changes

## Domain Entities
- Customer — companies that purchase service contracts
- Location — physical sites belonging to a customer
- WorkOrder — a job to be performed at a location
- Technician — field staff who execute work orders
- Schedule — assignment of technician to work order with time slot
- Part — inventory items used in work orders

## Branches
- `main`        production (architect only)
- `develop`     integration (architect merges here)
- `feature/*`   your working branches

## Do NOT Touch
- `terraform/`            architect managed
- `src/config/`           architect managed
- `.github/workflows/`    architect managed
- `prisma/migrations/`    run migrate dev only, never edit migration files

## GCP Resources (Staging)
- Project ID: [TO BE FILLED — ask architect]
- Region: us-central1
- Service: acme-fsm-staging
- Registry: us-central1-docker.pkg.dev/[PROJECT_ID]/acme-fsm
