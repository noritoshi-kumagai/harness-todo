# Functional Core CLI Task Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add the first functional-core CLI architecture skeleton, including Result-based error handling, typestate-oriented task modeling, and workflow-friendly directory structure.

**Architecture:** The CLI is a thin presentation adapter over `application`, `domain`, and `infrastructure` layers. Unknown input is decoded before use, domain transitions are typed, and side effects stay behind repository ports while `Result` composes the flow.

**Tech Stack:** Node.js, TypeScript, pnpm, @praha/byethrow, @praha/error-factory, ts-pattern, Vitest

### Task 1: Install the architectural dependencies

**Files:**
- Modify: `package.json`
- Modify: `pnpm-lock.yaml`
- Modify: `README.md`

**Step 1: Add the new runtime dependencies**

Install:

- `@praha/byethrow`
- `@praha/error-factory`
- `ts-pattern`

**Step 2: Document the architectural toolchain**

Update `README.md` so the repository describes these libraries as part of the design, not as incidental utilities.

**Step 3: Run install verification**

Run: `pnpm install`
Expected: lockfile updates successfully and no engine mismatch occurs.

### Task 2: Create the layered source skeleton

**Files:**
- Create: `src/shared/errors/`
- Create: `src/shared/result/`
- Create: `src/domain/task/`
- Create: `src/application/task/`
- Create: `src/infrastructure/task/`
- Create: `src/presentation/cli/`

**Step 1: Create the folders and barrel files**

Add the first entry points for each layer.

**Step 2: Keep `src/index.ts` as a small top-level export**

Expose the architecture root without mixing business logic into the top level.

**Step 3: Run typecheck**

Run: `pnpm typecheck`
Expected: no TypeScript errors.

### Task 3: Add the first end-to-end sample workflow

**Files:**
- Create: `src/domain/task/task-state.ts`
- Create: `src/domain/task/title.ts`
- Create: `src/domain/task/transitions.ts`
- Create: `src/application/task/add-task.ts`
- Create: `src/application/task/task-repository.ts`
- Create: `src/presentation/cli/decode-command.ts`
- Create: `src/presentation/cli/present-result.ts`
- Create: `src/shared/errors/task-errors.ts`
- Create: `tests/unit/domain/*.test.ts`
- Create: `tests/unit/application/*.test.ts`
- Create: `tests/unit/presentation/*.test.ts`

**Step 1: Write failing tests for domain transitions and command decoding**

Cover title validation, initial state creation, and one CLI command decode path.

**Step 2: Implement minimal Result-based flow**

Add a single vertical slice, likely `task add <title>`, with `decode -> validate -> usecase -> persist -> present`.

**Step 3: Verify the vertical slice**

Run: `pnpm test`
Expected: all new unit tests pass.

### Task 4: Add architectural guardrails

**Files:**
- Modify: `AGENTS.md`
- Modify: `docs/adr/0002-functional-core-cli-architecture.md`
- Optionally create: `docs/adr/0003-architecture-boundary-rules.md`

**Step 1: Encode usage guidance**

Document where `Result`, error factories, and typestate belong, and where they should not be bypassed.

**Step 2: Add follow-up guardrail plan**

If custom lint rules are deferred, record that as the next explicit step rather than an implicit intention.

**Step 3: Run full verification**

Run: `pnpm verify`
Expected: format, lint, typecheck, tests, and current E2E placeholder all succeed.
