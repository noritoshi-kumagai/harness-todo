import { match } from "ts-pattern";

import type { AddTaskError } from "../../application/task/add-task.js";
import type { ReadyTask } from "../../domain/task/index.js";
import { Result } from "../../shared/result/index.js";

export function presentAddTaskResult(result: Result.Result<ReadyTask, AddTaskError>): string {
  return match(result)
    .with({ type: "Success" }, ({ value }) => `Created task ${value.id}: ${value.title.value}`)
    .with(
      { type: "Failure", error: { name: "InvalidTaskTitleError" } },
      () => "Title must not be blank.",
    )
    .with({ type: "Failure", error: { name: "RepositoryWriteError" } }, () => {
      return "Failed to save task.";
    })
    .exhaustive();
}
