# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**수강길잡이** — an AI course-planning assistant for university students. Full spec: `수강길잡이_PRD_최종본.md` (source of truth for feature scope; read it before implementing any F1–F4 work, don't rely on this summary alone).

Four features, in build priority order:
| ID | Feature | Priority |
|---|---|---|
| F1 | 수강평 해시태그 & AI 요약 — review hashtags + AI-generated course summary | P0 (MVP) |
| F2 | 분야 통합 검색 — search returns course-name matches AND field/category matches, shown as separate sections | P0 (MVP) |
| F3 | 산업/진로 분야 키워드 검색 — cross-department search by industry/career keyword (e.g. "반도체"), via embedding similarity | P1 |
| F4 | AI 맞춤 커리큘럼 설계 — semester-by-semester curriculum recommendation given major + interest fields | P1, highest complexity |

Non-goals (do not build): actual 수강신청(registration), 성적 관리/학적 조회, timetable/schedule-conflict checking for F4 (explicitly deferred in the PRD).

## Current state of the codebase

This is a **frontend-only prototype** (originally scaffolded via v0.app). There is no backend, no database, and no LLM integration yet — every page/component reads from `lib/mock-data.ts`, which is the single source of mock truth (courses, reviews, field categories, curriculum recommendations, predefined hashtags). When implementing real functionality, replace call sites that import from `lib/mock-data.ts` with real data-fetching, don't extend the mock data as if it were permanent.

Existing structure:
- `app/` — App Router pages: `/` (home), `/search`, `/fields`, `/courses/[id]`, `/curriculum`
- `components/` — feature components (`hero-search`, `search-results`, `fields-explorer`, `course-card`, `course-badges`, `ai-summary-card`, `review-composer`, `review-list`, `curriculum-planner`) plus `components/ui/` (shadcn primitives)
- `lib/mock-data.ts` — all mock domain data + types (`Course`, `Review`, `FieldCategory`, `CurriculumSemester`, etc.) — **not** the real schema; see `.claude/skills/neon-schema-migrations` for the intended DB schema
- `lib/utils.ts` — shadcn's `cn()` helper

## Commands

Package manager is **pnpm** (`pnpm-lock.yaml` present — don't use npm/yarn).

```
pnpm dev      # start dev server
pnpm build    # production build
pnpm start    # run production build
pnpm lint     # eslint .
```

No test suite is configured yet. No ESLint config file is currently checked in despite the `lint` script — confirm/set one up before relying on `pnpm lint`.

## Target tech stack (PRD §10 — not all installed yet)

- **Framework**: Next.js (App Router) — frontend + backend (Route Handlers/Server Actions) in one codebase
- **Database**: Neon (serverless Postgres), pgvector extension for embedding similarity
- **Hosting**: Vercel — Preview deploys pair with Neon branches
- **UI**: Tailwind CSS v4 + shadcn/ui (`components.json`: style `base-nova`, base color `neutral`, RSC on), `lucide-react` icons
- **ORM**: **not yet decided** (Prisma vs Drizzle) — confirm with the user before scaffolding one, don't default to either
- **LLM vendor**: **not yet decided** — AI-calling code should go through a provider-agnostic interface, not a hardcoded SDK

Target architecture once backend work starts (PRD §10.2):
```
Next.js frontend → Next.js Route Handler → Neon Postgres (read/write)
                                          → LLM API (F1 summary, F3 relevance, F4 interest-matching)
```
AI calls happen server-side only, never from the client. Deterministic logic (credit calculations, search filtering) stays separate from LLM-backed logic (summarization, relevance ranking) — see the `curriculum-recommendation-engine` skill for how this split applies to F4 specifically.

## Development plan

Work proceeds sprint-by-sprint per `docs/sprints/00-overview.md` — start there for the current sprint order, dependency graph, and phase mapping. Each `docs/sprints/0N-*.md` file has its own task checklist and Definition-of-Done checklist; check items off as they're actually completed (don't pre-check), and keep the status in `00-overview.md` in sync. Don't start a sprint's tasks before its listed prerequisite sprint(s) are done.

## Agents and skills already set up for this project

Domain-specific work should go through these rather than re-deriving context from scratch:

- **Agents** (`.claude/agents/`): `nextjs-ui` (frontend/App Router), `db-architect` (Neon schema/migrations), `ai-integration` (LLM calls for F1/F3/F4), `backend-logic` (deterministic Route Handler logic — F2 search, F4 credit math, F1 abuse filtering)
- **Skills** (`.claude/skills/`): `neon-schema-migrations`, `pgvector-embedding-search`, `review-ai-summary`, `dual-field-search`, `curriculum-recommendation-engine`, `vercel-neon-deployment` — each encodes the PRD's specific requirements/edge cases for that feature area, auto-triggered by description match

Don't duplicate what's already specified in those files — read them when working in their area instead of re-deriving the same constraints from the PRD each time.

## Constraints that apply across features

- Vercel serverless functions have execution-time/payload limits — F4's multi-step recommendation flow in particular needs streaming or async-generate-then-poll rather than one blocking request (PRD §10.4, §12).
- Any AI-generated recommendation (especially F4's curriculum output) must carry an explicit "참고용, 최종 확인은 학과 사무실" disclaimer as a response field, not just frontend copy.
- User data collection follows a minimal-PII principle — no real names/student IDs in the `User` entity (PRD §9).
