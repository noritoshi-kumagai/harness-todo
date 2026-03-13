import { TaskAlreadyDoneError, TaskTitleLockedError } from "../../shared/errors/index.js";
import { Result } from "../../shared/result/index.js";
import type { DoneTask, EditableTask, ReadyTask, Task, WipTask } from "./task-state.js";
import type { TaskTitle } from "./title.js";

export function createReadyTask(input: { id: string; title: TaskTitle }): ReadyTask {
  return {
    id: input.id,
    status: "READY",
    title: input.title,
  };
}

export function startTask(task: ReadyTask): Result.Result<WipTask, never> {
  return Result.succeed({
    ...task,
    status: "WIP",
  });
}

export function changeTaskTitle(
  task: Task,
  title: TaskTitle,
): Result.Result<EditableTask, TaskTitleLockedError> {
  if (task.status === "DONE") {
    return Result.fail(new TaskTitleLockedError());
  }

  return Result.succeed({
    ...task,
    title,
  });
}

export function completeTask(task: Task): Result.Result<DoneTask, TaskAlreadyDoneError> {
  if (task.status === "DONE") {
    return Result.fail(new TaskAlreadyDoneError());
  }

  return Result.succeed({
    ...task,
    status: "DONE",
  });
}
