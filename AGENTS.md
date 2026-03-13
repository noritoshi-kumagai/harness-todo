# AGENTS.md

Purpose: keep this repository easy for coding agents to change safely.

Source of truth:
- Runtime and toolchain: `package.json`, `.node-version`, `.npmrc`
- Architecture decisions: `docs/adr/*.md`
- Current implementation plans: `docs/plans/*.md`
- Behavior verification: `tests/unit`, `tests/e2e`

Rules:
- Prefer deterministic tools over prompt instructions.
- Run `pnpm verify` before claiming work is done.
- Do not weaken lint, test, or hook settings without updating the relevant ADR.
- Keep this file short; move durable decisions to ADRs.
- Add or supersede ADRs instead of rewriting history.
- Decode external input before it reaches `application` or `domain`.
- Return `Result` from fallible flows; do not use exceptions for routine control flow.
- Keep domain logic pure and push side effects to `infrastructure`.
- Use typestate and exhaustive matching when branching on state or errors.

Default workflow:
1. Read `README.md`, then the latest relevant ADR.
2. Make the smallest useful change.
3. Run targeted checks during work and `pnpm verify` before handoff.
4. Record durable process or architecture changes in `docs/adr`.
