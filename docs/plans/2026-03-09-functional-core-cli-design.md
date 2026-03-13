# Functional Core CLI Task Design

This design defines the first application architecture for the study-session sample repository.
The sample remains intentionally small, but its structure is chosen to teach AI-friendly design rather than shortest-path implementation.

## Goals

- Make control flow explicit and deterministic
- Encode error handling as data rather than exceptions
- Represent task lifecycle with typestate
- Keep side effects at the edges
- Make the architecture easy to explain in a 20-minute advanced section

## Architecture

The repository will expose a CLI application as the first adapter.
The CLI is not the system; it is only an input and output shell around a functional core.

The core flow is:

`argv -> decode -> validate -> use case -> repository port -> presenter`

The domain model owns:

- task identity
- title constraints
- status typestate
- state transition rules

The application layer owns:

- command orchestration
- repository contracts
- result composition across decode, domain, and persistence

The infrastructure layer owns:

- file-backed persistence
- runtime adapters such as clock or id generation if needed

The presentation layer owns:

- CLI command parsing
- mapping results and domain data to terminal output

## Error strategy

Errors are represented as data via `@praha/byethrow`.
Each use case returns a closed error union.
Error definitions use `@praha/error-factory` so they have stable names and optional fields.

Examples:

- `DecodeCommandError`
- `InvalidTitleError`
- `TaskNotFoundError`
- `InvalidStatusTransitionError`
- `RepositoryReadError`
- `RepositoryWriteError`

The CLI handles errors with `ts-pattern` and `.exhaustive()` to keep branching local and explicit.

## Typestate strategy

The sample should avoid a single mutable `Task` model with status checks spread across the codebase.
Instead, model status as a discriminated union of state-specific types.

Example direction:

- `ReadyTask`
- `WipTask`
- `ReviewTask`
- `DoneTask`

Transitions become explicit functions.
Examples:

- `startTask(readyTask) -> Result<WipTask, StartTaskError>`
- `requestReview(wipTask) -> Result<ReviewTask, RequestReviewError>`
- `completeTask(reviewTask) -> Result<DoneTask, CompleteTaskError>`

This structure supports both Totality and AI readability.

## Workflow style

The code should prefer small pure functions composed through `Result.pipe`, `Result.andThen`, and `Result.map`.
The intended teaching shape is Railway Oriented Programming:

`decode(input).andThen(validate).andThen(runUseCase).andThen(persist).map(present)`

Side effects stay in infrastructure and are invoked by application services.
Domain functions should be referentially transparent whenever possible.

## Initial implementation scope

The next implementation pass should install and wire:

- `@praha/byethrow`
- `@praha/error-factory`
- `ts-pattern`

Then create a minimal but real sample flow, likely one command such as `task add <title>` or `task start <id>`, to prove the architecture end-to-end.

The sample should include tests at three levels:

- pure domain tests
- application orchestration tests with fake repository
- CLI-level tests for presentation mapping
