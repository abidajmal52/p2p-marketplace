# P2P Equipment Rental Marketplace

A marketplace prototype for renting equipment directly between
owners and renters in Bangladesh. The repository provides a Next.js
marketplace demo, a PostgreSQL/Prisma data model, initial booking lifecycle
APIs, unit tests, and browser interaction tests.

> **Readiness notice:** This repository is a development prototype, not a
> production-ready marketplace. Authentication and authorization, personal-data
> handling, payment and SMS provider verification, durable job processing, and
> end-to-end acceptance coverage need further implementation and review before
> real users, identity documents, or money are handled. See
> [Known limitations](#known-limitations-and-production-gate).

## Contents

- [Product scope](#product-scope)
- [Architecture](#architecture)
- [Requirements](#requirements)
- [Local development](#local-development)
- [Environment configuration](#environment-configuration)
- [Working procedures](#working-procedures)
- [Application routes](#application-routes)
- [Quality checks](#quality-checks)
- [Database operations](#database-operations)
- [Deployment and operations](#deployment-and-operations)
- [Known limitations and production gate](#known-limitations-and-production-gate)
- [Project documentation](#project-documentation)

## Product scope

The app is scoped to the Q1 rental workflow: browse equipment, submit listings,
request a booking, accept rental terms, record payment state, and record
handover and return events. The initial product assumptions are pickup-only
handover, an intended Bangla-first customer experience, and manual administration for
payouts, refunds, and disputes. This does not imply that every workflow is
complete or that every Q1 requirement has been acceptance-tested.

The interactive demo UI is available at `/` (home), `/items` (searchable gear),
`/items/[id]` (gear detail and booking preview), `/dashboard` (local saved
gear/requests/listings), `/listings/new` (owner listing preview), and
`/admin/work-list` (sample admin queue). UI actions use sample data and
browser-local storage; they do not create real server-side marketplace records.

## Architecture

| Area | Technology / location |
| --- | --- |
| Web application and API | Next.js 15, React 19, TypeScript; `src/app` |
| Data access | Prisma ORM; `prisma/schema.prisma` and `prisma/migrations` |
| Database | PostgreSQL 16 |
| Local supporting services | Redis 7, MinIO, Mailpit; `docker-compose.yml` |
| Validation and domain helpers | Zod and `src/lib` |
| Unit tests | Vitest; `tests` |
| Browser interaction tests | Playwright; `e2e` |
| Continuous integration | GitHub Actions; `.github/workflows/ci.yml` |

## Requirements

- Node.js 22 and npm
- Docker with Docker Compose (for the local PostgreSQL and optional supporting
  services)
- Git

## Run the interactive frontend demo

The sample marketplace UI runs without PostgreSQL, Docker, or `.env.local`.
Its sample listings, saved gear, booking previews, listing previews, and admin
queue are client-side demonstrations stored in the browser only.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Explore `/items`, open an
item to preview dates and costs, save gear, create a local listing preview, and
view the dashboard or sample admin queue. Stop the development server with
`Ctrl+C`. Clear the site's browser storage to remove demo data.

## Full-stack local development

The database and environment setup below are needed for Prisma migrations and
the current database-backed API routes; they are not required to browse the
frontend demo.

1. Install dependencies if you have not already:

   ```bash
   npm ci
   ```

2. Create `.env.local` in the repository root using the example below. Keep
   real credentials out of Git.

3. Start the local dependencies:

   ```bash
   docker compose up -d postgres redis minio mailpit
   ```

   PostgreSQL is required for database-backed routes. Redis, MinIO, and Mailpit
   are provided as local infrastructure for future integrations; their
   presence does not mean the current application uses them for OTP, file
   storage, or email.

4. Generate the Prisma client and apply development migrations:

   ```bash
   npx prisma generate
   npx prisma migrate dev
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

   Open `http://localhost:3000`.

Stop local services when finished with `docker compose down`. This preserves
the named PostgreSQL volume. To remove local database data, use
`docker compose down -v` only when you intentionally want to delete that data.

## Environment configuration

Create `.env.local` (ignored by Git) for local work:

```dotenv
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/p2p_rental
REDIS_URL=redis://localhost:6379
S3_ENDPOINT=http://localhost:9000
S3_ACCESS_KEY=minioadmin
S3_SECRET_KEY=minioadmin
S3_BUCKET=p2p-private
BD_SMS_API_KEY=
BD_SMS_API_URL=
PAYMENT_WEBHOOK_SECRET=replace-with-a-local-random-secret
SSL_COMMERZ_STORE_ID=
SSL_COMMERZ_STORE_PASSWORD=
```

The local database, MinIO, and Redis credentials match `docker-compose.yml` and
are for local development only. Set production credentials through the hosting
platform's secret manager; do not commit `.env.local`, API keys, passwords, or
webhook secrets. Several integration variables are reserved for intended
services but are not yet wired to production providers.

## Working procedures

### Typical development change

1. Create a focused branch from the project base branch.
2. Install dependencies with `npm ci`; start required local services and
   configure `.env.local`.
3. Make the smallest change that satisfies the requirement. Update the schema
   through a Prisma migration if the data model changes.
4. Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`.
   Run `npm run test:e2e` for changes affecting browser behavior.
5. Review the diff for accidental files or secrets, commit the change, and push
   the branch.
6. Open a pull request and wait for CI and human review before merging.

### Database schema change

For local development, create and apply a named migration:

```bash
npx prisma migrate dev --name describe_the_change
npx prisma generate
npx prisma migrate status
```

Review the generated SQL and test the migration against a disposable database
before proposing it. Commit the schema and migration together. In a deployment
environment, apply committed migrations with:

```bash
npx prisma migrate deploy
```

Do not use `prisma migrate dev` against production. Take and verify a database
backup before production schema changes, and use the deployment's normal
rollback/restore procedure if a migration causes an incident.

### Pull request and CI procedure

The checked-in workflow runs on pull requests and pushes to `main`. It installs
with `npm ci`, then runs lint, TypeScript type checking, Prisma validation and
client generation, unit tests, and a production build. Playwright is a separate
local command today; the current CI workflow does not run the browser suite.
Resolve failed checks before merging and review migration SQL and data/privacy
implications as part of the change.

### Release and incident procedure

There is no automated production deployment configured in this repository.
Before any release, provision supported runtime infrastructure and secrets,
verify backups and restore access, deploy the reviewed commit, apply migrations
with `prisma migrate deploy`, and run a post-deploy health and critical-flow
check. Monitor application and database logs, preserve relevant request and
transaction identifiers, and escalate payment, identity, or privacy incidents
to the responsible operator. Do not retry money movement or alter production
records manually without an audited, approved recovery procedure.

## Application routes

The browser UI routes are:

| Route | Current purpose |
| --- | --- |
| `/` | Marketplace introduction, category links, featured sample gear |
| `/items` | Search, neighborhood/category filters, sorting, saved gear |
| `/items/[id]` | Sample listing details, date selection, price breakdown, local booking preview |
| `/dashboard` | Browser-local booking previews, saved gear, and owner listing previews |
| `/listings/new` | Owner listing preview form stored only in this browser |
| `/admin/work-list` | Interactive sample moderation queue; changes are temporary |

These pages make no production booking, login, payment, identity-verification,
or admin changes. Sample inventory and all browser-only actions are clearly
labeled in the UI.

The current API surface is organized around these Next.js route handlers:

| Route | Current purpose |
| --- | --- |
| `/api/auth/otp`, `/api/auth/verify` | Request and verify an OTP |
| `/api/nid/submit`, `/api/admin/nid/[userId]/approve` | Submit identity-verification metadata and admin approval |
| `/api/listings`, `/api/items`, `/api/admin/listings/[listingId]/approve` | Listing and item operations |
| `/api/bookings` | Create a booking request and hold requested dates |
| `/api/agreements/accept` | Record agreement acceptance |
| `/api/payments`, `/api/payments/webhook` | Payment record and webhook handling |
| `/api/handover`, `/api/returns` | Record handover and return events |
| `/api/admin/work-list` | Retrieve the admin work-list |

These are implementation endpoints, not a stable public API contract. Request
validation and authentication behavior vary by route; do not expose the API
publicly or treat caller-supplied IDs/headers as trusted identity until the
production-readiness work is complete.

## Quality checks

Run the standard checks before opening a pull request:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

The Playwright configuration starts and stops the Next.js development server
for the test run. These browser tests cover frontend demo interactions and do
not require the database:

```bash
npx playwright install chromium
npm run test:e2e
```

Coverage includes catalog search and favorites, item details, local booking
and listing previews, mobile navigation, and admin demo queue controls. These
are UI checks, not acceptance tests for real booking, payment, identity, or
admin processing. A passing run does not mean the full rental journey or all
Q1 requirements are production-ready.

## Database operations

Prisma models cover users, identity-verification status and consent, listings,
calendar blocks, bookings, agreement acceptances, payments, handover logs,
admin tasks, and audit/access records. Migrations are stored in
`prisma/migrations`.

Useful commands:

```bash
npx prisma validate
npx prisma migrate status
npx prisma studio
```

Treat database backups as sensitive because database records may contain
personal and marketplace data. Restrict access, encrypt backups at rest and in
transit, define retention, and periodically test restoration before using real
customer data.

## Deployment and operations

The repository includes a Codespaces setup note at
[`docs/DEPLOYMENT_CODESPACES.md`](docs/DEPLOYMENT_CODESPACES.md), local service
definitions in `docker-compose.yml`, and CI configuration in
`.github/workflows/ci.yml`. These files support development and validation;
they are not a complete production deployment, monitoring, backup, or
disaster-recovery system.

For production, provide managed PostgreSQL with TLS and tested backups, an
approved secrets manager, application hosting, structured log collection,
alerting, access controls, and a reviewed deployment/rollback process.
Configure real SMS, identity-document storage, and payment integrations only
after their security and provider requirements are implemented and tested.

## Known limitations and production gate

Do not use the current build to process real customer identity documents,
payments, or production bookings without completing a security and operational
readiness review. In particular:

- OTP issuance uses in-process memory and a console/mock SMS adapter; it is not
  durable or connected to a real SMS provider.
- Route-level authentication and role-based authorization are not production
  ready. Some admin behavior relies on a caller-provided `x-user-role` header,
  which is not an authentication mechanism.
- NID submission currently records only the last four digits and metadata; the
  full encrypted identity-document workflow and private document storage are
  not implemented.
- Payment webhook handling uses a shared-string signature comparison and
  booking amount check; it does not perform provider-specific server-to-server
  verification or constitute a complete payment integration.
- Redis and S3/MinIO configuration are present for local development, but
  durable OTP state, production object storage, and associated retention and
  access policies are not implemented.
- The UI is an interactive demo rather than a production marketplace. It uses
  sample listings and browser-local state; the booking and listing forms do
  not create server-side records. Browser tests cover key demo interactions
  but are not a complete end-to-end rental acceptance suite.
- The current demo copy is English and does not yet meet the intended
  Bangla-first localization requirement.
- Monitoring, rate limiting, backup automation, incident response, and
  production deployment automation still need implementation and operational
  ownership.

Before launch, implement and independently review authentication/RBAC,
rate-limited durable OTP delivery, secure identity verification and private
storage, provider-verified payments and idempotent event handling, operational
monitoring and recovery, and acceptance tests for the full rental lifecycle.

## Project documentation

- [`docs/Q1_TRACEABILITY.md`](docs/Q1_TRACEABILITY.md) — Q1 requirement mapping
  to code areas and intended tests.
- [`docs/DEPLOYMENT_CODESPACES.md`](docs/DEPLOYMENT_CODESPACES.md) — Codespaces
  environment setup.
