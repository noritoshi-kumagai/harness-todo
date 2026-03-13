import type { ReadyTask } from "../../domain/task/index.js";
import { createReadyTask, createTaskTitle } from "../../domain/task/index.js";
import type { InvalidTaskTitleError, RepositoryWriteError } from "../../shared/errors/index.js";
import { Result } from "../../shared/result/index.js";
import type { TaskRepository } from "./task-repository.js";

export type AddTaskInput = {
  readonly title: string;
};

export type AddTaskError = InvalidTaskTitleError | RepositoryWriteError;

export async function addTask(
  dependencies: {
    createId(): string;
    repository: TaskRepository;
  },
  input: AddTaskInput,
): Result.ResultAsync<ReadyTask, AddTaskError> {
  return Result.pipe(
    createTaskTitle(input.title),
    Result.map((title) =>
      createReadyTask({
        id: dependencies.createId(),
        title,
      }),
    ),
    Result.andThen((task) => dependencies.repository.save(task)),
  );
}
