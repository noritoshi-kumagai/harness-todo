import type { ReadyTask } from "../../domain/task/index.js";
import type { RepositoryWriteError } from "../../shared/errors/index.js";
import type { Result } from "../../shared/result/index.js";

export type TaskRepository = {
  save(task: ReadyTask): Result.ResultAsync<ReadyTask, RepositoryWriteError>;
};
