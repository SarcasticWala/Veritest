# Veritest (QA Intelligence Hub)

Monorepo scaffold tracking **TRD v1.0** (architecture, data model, reference stack, security) and the five
corrections applied to it: the Prisma + pgvector raw-query caveat, the shared `Finding` module/table (not split
per domain), the `api-workspace/` and `automation/` frontend feature folders, Redux Toolkit + RTK Query as the
resolved state-management decision, and CSRF scoped to the refresh-token cookie endpoint.

This is a **structural skeleton**, not a feature-complete build: the `apps/api/src/modules/agents` module is the
full Clean Architecture reference pattern (presentation / application / domain / infrastructure); the other 14
backend modules and the frontend's feature folders follow the same shape with minimal stubs, ready for feature
work to land into one module/screen at a time, per the TRD's implementation sequence (TRD Section 11).

**Package manager note:** the TRD's reference stack suggested pnpm; this environment couldn't enable Corepack's
pnpm shim without admin rights (`EPERM` on `C:\Program Files\nodejs\pnpm`), so this scaffold uses **npm
workspaces** instead, with **Turborepo** (installed as a plain devDependency, not via Corepack) for task
orchestration. Functionally equivalent for this project's scale; switch to pnpm later if you get admin rights
and prefer it.

## Prerequisites

- Node.js 20+ (tested with v22.13.1)
- Docker Desktop (for Postgres + Redis)
- Git

## First run

```powershell
# 1. Install dependencies
npm install

# 2. Start Postgres (with pgvector) and Redis
docker compose up -d

# 3. Copy env and fill in secrets
copy .env.example .env

# 4. Generate the Prisma client and run the first migration
npm run db:generate
npm run db:migrate

# 5. Run everything (web + api + worker) in dev mode
npm run dev
```

- Web: http://localhost:5173
- API: http://localhost:3000

## What's here

See `prisma/schema.prisma` for the core data model (TRD Section 4) and `apps/api/src/modules/agents` for the
reference module pattern (TRD Section 3: one Agent Registry, versioned agent definitions, never one service per
capability). `packages/agent-runtime` holds the agent registry/orchestration contracts; `packages/model-gateway`
is a provider-agnostic LLM gateway currently wired to a local stub provider only — no real model calls are made
by this scaffold.

## Not yet implemented (by design, this pass)

- The six MVP agents' actual business logic (Requirement Review, Test Case Generation, API Contract Analysis,
  Automation Code Review, Failure/Flaky Analysis, Defect Drafting).
- Real LLM provider wiring in `model-gateway` (only a local fake provider exists).
- Real Jira/Git/CI connectors in `integrations` (interfaces + stubs only).
- Full CRUD + business rules in the 14 non-`agents` backend modules.
- shadcn/ui components beyond a hand-rolled `Button` + `cn()` helper — run `npx shadcn@latest init` yourself
  interactively to pull in the full component set when you're ready (this scaffold didn't do it to avoid an
  unattended interactive CLI prompt).
