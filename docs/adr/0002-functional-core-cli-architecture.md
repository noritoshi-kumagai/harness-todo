# ADR 0002: Functional Core CLI Architecture for the Task Sample

- Status: Accepted
- Date: 2026-03-09
- Supersedes: None

## Context

This repository is intended to support a study session about software architecture in the AI coding era.
The sample application is a task app, but the teaching goal is not CRUD alone.
The repository should demonstrate how to structure code so an AI agent can work with it predictably.

The architecture topics to teach are:

- Error as Data
- Totality
- Typestate
- Railway Oriented Programming
- Functional Core
- Domain Modeling Made Functional

If the sample uses a conventional mutable CRUD structure with broad object types, scattered guards, and exception-heavy control flow, it will not support that teaching goal.

## Decision

We adopt a CLI-first architecture with a functional core and explicit workflow boundaries.

### Layers

- `presentation/cli`: decode command-line input, call use cases, and present output
- `application`: orchestrate use cases and ports
- `domain`: pure business logic, value objects, typestate transitions
- `infrastructure`: file storage and other side-effecting adapters
- `shared`: reusable result helpers, error definitions, and common utilities

### Error model

- Use `@praha/byethrow` as the default Result abstraction
- Use `@praha/error-factory` to define closed error unions with explicit names and fields
- Use `ts-pattern` for exhaustive branching over error and state unions
- Reserve thrown exceptions for unrecoverable process-level failures only

### Control flow

The default workflow shape is:

`decode -> validate -> domain -> persist -> present`

Each stage returns a `Result` and should avoid partial functions where practical.
Unknown external input must be decoded before it reaches application or domain logic.

### State model

Task status is modeled as typestate, not as an unconstrained string checked throughout the system.
State-specific types and transition functions should eliminate invalid operations as early as possible.

## Consequences

- The sample repository can directly demonstrate the architectural techniques covered in the study session.
- Application logic becomes easier for AI agents to modify because control flow, state, and errors are explicit.
- Some initial setup cost increases because the codebase is more structured than a simple CRUD sample.
- Future UI work can be added as another presentation adapter without changing the core model.
