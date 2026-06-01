# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

**LTI — Talent Tracking System**, a full-stack ATS demo. A React (Create React App) frontend, an Express + TypeScript backend, Prisma ORM over PostgreSQL. **Cypress** is the E2E testing framework used in this project (`cypress` devDependency in `frontend/`). The E2E suite targets the running application (frontend on port 3000, backend on port 3010).

The repo is two independent npm packages (`backend/` and `frontend/`) plus a thin root `package.json` that only points Prisma at `backend/prisma/schema.prisma`. There is no workspace tooling — install and run each side separately.

## Commands

Database (from repo root):
```bash
docker-compose up -d        # start PostgreSQL (reads DB_* from root .env)
docker-compose down
```

Backend (`cd backend`):
```bash
npm install
npx prisma generate         # regenerate client after editing schema.prisma
npx prisma migrate dev      # apply/create migrations
./node_modules/.bin/ts-node prisma/seed.ts   # seed example data
npm run dev                 # ts-node-dev with respawn, hot reload (use for development)
npm run build               # tsc -> dist/
npm start                   # node dist/index.js (requires build first)
npm test                    # jest (ts-jest), all *.test.ts under src/
npx jest path/to/file.test.ts          # single test file
npx jest -t "name of test"             # single test by name
```
Backend serves on **http://localhost:3010**.

Frontend (`cd frontend`):
```bash
npm install
npm start                   # CRA dev server on http://localhost:3000
npm run build
npm test                    # NOTE: script is `jest --config jest.config.js` but no
                            # jest.config.js exists yet; CRA's `react-scripts test` is the
                            # working alternative until one is added
npx cypress open            # Cypress interactive test runner (E2E)
npx cypress run             # Cypress headless (CI mode)
npx cypress run --spec "cypress/e2e/my-test.cy.js"   # single spec file
```
Cypress requires both servers running (backend on 3010, frontend on 3000) before executing tests.

## Architecture

### Backend — DDD layered (TypeScript)
Request flow is strictly layered; follow it when adding features (see `backend/ManifestoBuenasPracticas.md` and `backend/src/prompts/CreateNewRoute.md`):

`routes/` → `presentation/controllers/` → `application/services/` → `domain/models/` → Prisma

- `domain/models/` — domain entities as classes (`Candidate`, `Position`, `Application`, etc.) that encapsulate business logic and their own persistence (`.save()`), not anemic data bags.
- `application/services/` — orchestration; also `validator.ts` (input validation) and `fileUploadService.ts` (multer uploads to `uploads/`).
- `presentation/controllers/` — translate HTTP ↔ services; tests live next to controllers and services as `*.test.ts`.
- `routes/` — Express routers, mounted in `src/index.ts`.

`src/index.ts` is the entry point: it instantiates a single `PrismaClient` and attaches it to every request as `req.prisma` (middleware), enables CORS for `http://localhost:3000`, and mounts `/candidates`, `/positions`, and a top-level `POST /upload`.

API endpoints are specified in `backend/api-spec.yaml` (also served via swagger-ui). The data model and its diagram are in `backend/ModeloDatos.md`.

### Frontend — React (mostly JS, some TS)
- Routing in `src/App.js` (react-router): `/` dashboard, `/add-candidate`, `/positions`, `/positions/:id`.
- Components in `src/components/` (`.js`), API calls in `src/services/candidateService.js` using axios against the backend on port 3010 (URLs are hardcoded, not env-driven).
- UI stack: react-bootstrap + bootstrap, drag-and-drop via both `react-dnd` and `react-beautiful-dnd`, `react-datepicker`.

### Data model
Recruiting domain centered on `Candidate` (with `Education`, `WorkExperience`, `Resume`) applying to a `Position` (owned by a `Company`, governed by an `InterviewFlow` of ordered `InterviewStep`s). An `Application` links a candidate to a position at a current step; `Interview`s record results per step. Full schema: `backend/prisma/schema.prisma`.

## Important config gotchas

- `backend/prisma/schema.prisma` **hardcodes** the datasource `url` (`postgresql://LTIdbUser:...@localhost:5432/LTIdb`) instead of reading `DATABASE_URL`. The root `.env` defines `DB_*` and a `DATABASE_URL`, but Prisma uses the literal in the schema. Keep the two in sync, or switch the schema to `env("DATABASE_URL")`, when changing DB credentials.
- Postgres connection (docker-compose / seed): host `localhost`, port `5432`, db `LTIdb`, user `LTIdbUser`.
- `.env` is gitignored except `.env.example`; `build/` and `dist/` are gitignored.
</content>
</invoke>
