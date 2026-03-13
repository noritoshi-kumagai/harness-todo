# ADR 0001: Harness-First Foundation

- Status: Accepted
- Date: 2026-03-09

## Context

This repository will be used as a sample task application for AI study sessions.
The product requirements are intentionally undecided, but the environment needs to support safe agent-driven iteration from the beginning.

The primary risk is not missing features. The primary risk is ending up with a repository that is easy to change incorrectly and hard to verify.

## Decision

We adopt a harness-first repository foundation:

- Node.js and TypeScript are the base runtime and language.
- pnpm is the package manager and command entry point.
- `AGENTS.md` is kept short and acts as a pointer, not a long rulebook.
- Durable decisions are stored as ADRs under `docs/adr`.
- Biome and Oxlint provide fast deterministic formatting and linting.
- Vitest is the default unit test runner.
- Playwright is installed early so browser E2E tests can be added without reworking the toolchain.
- Lefthook runs fast checks before commit and the full verification suite before push.
- CI runs the same `pnpm verify` command used locally.

## Consequences

- The repository is immediately usable as a teaching sample for harness engineering.
- Future application work inherits a standard command surface and verification flow.
- Some tools are installed before they are fully exercised by product code; this is intentional to reduce future setup churn.
