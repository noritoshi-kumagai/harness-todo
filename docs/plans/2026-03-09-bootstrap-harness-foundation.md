# Harness Foundation Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Create a Node.js + TypeScript + pnpm repository foundation that demonstrates harness engineering before the task app itself exists.

**Architecture:** Keep the codebase intentionally small. Put durable decisions in ADRs, route every quality gate through root `pnpm` scripts, and make local hooks and CI execute the same verification command.

**Tech Stack:** Node.js, TypeScript, pnpm, Biome, Oxlint, Vitest, Playwright, Lefthook, GitHub Actions

### Task 1: Bootstrap the repository

**Files:**
- Create: `.gitignore`
- Create: `.editorconfig`
- Create: `.node-version`
- Create: `.npmrc`
- Create: `package.json`
- Create: `tsconfig.json`

**Step 1: Write the minimal repository metadata**

Add Node.js and pnpm version constraints, root scripts, and exact development dependencies.

**Step 2: Run install**

Run: `pnpm install`
Expected: lockfile is generated and `prepare` installs git hooks.

**Step 3: Verify TypeScript wiring**

Run: `pnpm typecheck`
Expected: no TypeScript errors.

### Task 2: Add deterministic tool configuration

**Files:**
- Create: `biome.json`
- Create: `.oxlintrc.json`
- Create: `vitest.config.ts`
- Create: `playwright.config.ts`
- Create: `lefthook.yml`

**Step 1: Configure the tools**

Keep formatter, linter, unit tests, and E2E tests reachable through root scripts only.

**Step 2: Run tool-specific checks**

Run: `pnpm format:check`
Expected: formatting passes.

Run: `pnpm lint`
Expected: lint passes.

### Task 3: Seed documentation and verification entry points

**Files:**
- Create: `AGENTS.md`
- Create: `CLAUDE.md`
- Create: `README.md`
- Create: `docs/adr/0001-harness-first-foundation.md`
- Create: `src/index.ts`
- Create: `tests/unit/index.test.ts`
- Create: `tests/e2e/harness.spec.ts`

**Step 1: Add a minimal implementation artifact**

Create a tiny exported function so the repository has real TypeScript to lint, typecheck, and test.

**Step 2: Add tests**

Provide one passing unit test and one intentionally skipped E2E placeholder.

**Step 3: Run verification**

Run: `pnpm verify`
Expected: format, lint, typecheck, unit tests, and skipped E2E tests all complete successfully.

### Task 4: Add CI parity

**Files:**
- Create: `.github/workflows/ci.yml`

**Step 1: Mirror local verification in CI**

Use the same package manager and the same `pnpm verify` command.

**Step 2: Confirm repository status**

Run: `git status --short`
Expected: only intended new files are present.
