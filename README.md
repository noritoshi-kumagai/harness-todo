# harness-task

`harness-task` is a small task app sample repository being prepared for AI study sessions.
At this stage, the goal is not application features. The goal is a durable harness that keeps future changes verifiable.

## Why this setup

This repository follows a harness-engineering-first approach:

- `AGENTS.md` stays small and points to durable sources of truth.
- ADRs capture decisions that should outlive a single session.
- Fast deterministic tools handle formatting, linting, types, and tests.
- Unit and E2E test entry points exist from day one.
- Git hooks and CI enforce the same commands locally and remotely.

## Toolchain

- Node.js `24.8.0`
- pnpm `10.6.4`
- TypeScript
- `@praha/byethrow` for `Result`-based flows
- `@praha/error-factory` for explicit error unions
- `ts-pattern` for exhaustive branching
- Biome for formatting
- Oxlint for fast linting
- Vitest for unit tests
- Playwright for E2E scaffolding
- Lefthook for git hooks

## Commands

- `pnpm install`
- `pnpm format`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm test:e2e`
- `pnpm verify`

## Repository layout

- `src/`: implementation code
- `tests/unit/`: fast unit tests
- `tests/e2e/`: browser-level test entry point
- `docs/adr/`: immutable architecture and process decisions
- `docs/plans/`: implementation plans for future work

## Architecture direction

The first app adapter will be a CLI.
Its core architecture follows:

- `unknown -> decode`
- `error -> Result`
- `state -> Typestate`
- `logic -> pure function`
- `flow -> pipeline`

The target structure is a thin CLI over `presentation`, `application`, `domain`, `infrastructure`, and `shared` layers.

## Next scope

The actual task requirements, UI, and software architecture are intentionally deferred.
When those are decided, add a new ADR rather than overloading this README.
