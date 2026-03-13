# ADR 0003: Architecture Boundary Rules

- Status: Accepted
- Date: 2026-03-09

## Context

ADR 0002 defines a functional-core CLI architecture, but the repository also needs small, durable rules that prevent drift.
Without boundary guidance, the codebase can easily fall back to exception-heavy control flow, ad-hoc parsing, and business logic in adapters.

## Decision

We adopt the following boundary rules:

- `presentation` may parse raw input and format output, but it should not contain domain rules.
- `application` may orchestrate workflows and ports, but it should not inspect raw unknown input.
- `domain` should stay pure and deterministic.
- `infrastructure` may perform side effects, but it should not decide business rules.
- Fallible operations should prefer `Result` over thrown exceptions.
- Error branching should prefer exhaustive matching over open-ended conditionals.

## Consequences

- The repository gets a clearer default shape for future contributions.
- Lint-level enforcement can be added later without changing the architectural intent.
- Review becomes easier because layer violations are easier to spot.
