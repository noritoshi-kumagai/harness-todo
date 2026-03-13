import { Result } from "@praha/byethrow";
import { describe, expect, it } from "vitest";

import {
  changeTaskTitle,
  completeTask,
  createReadyTask,
  createTaskTitle,
  startTask,
} from "../../../src/domain/task/index.js";

describe("task transitions", () => {
  it("allows changing the title while the task is READY", () => {
    const title = createTaskTitle("Buy milk");
    const nextTitle = createTaskTitle("Buy eggs");

    expect(Result.isSuccess(title)).toBe(true);
    expect(Result.isSuccess(nextTitle)).toBe(true);
    if (Result.isFailure(title) || Result.isFailure(nextTitle)) {
      return;
    }

    const task = createReadyTask({ id: "task-1", title: title.value });
    const result = changeTaskTitle(task, nextTitle.value);

    expect(Result.isSuccess(result)).toBe(true);
    if (Result.isSuccess(result)) {
      expect(result.value.title.value).toBe("Buy eggs");
      expect(result.value.status).toBe("READY");
    }
  });

  it("allows changing the title while the task is WIP", () => {
    const title = createTaskTitle("Buy milk");
    const nextTitle = createTaskTitle("Buy eggs");

    expect(Result.isSuccess(title)).toBe(true);
    expect(Result.isSuccess(nextTitle)).toBe(true);
    if (Result.isFailure(title) || Result.isFailure(nextTitle)) {
      return;
    }

    const readyTask = createReadyTask({ id: "task-1", title: title.value });
    const wipTask = startTask(readyTask);

    expect(Result.isSuccess(wipTask)).toBe(true);
    if (Result.isFailure(wipTask)) {
      return;
    }

    const result = changeTaskTitle(wipTask.value, nextTitle.value);

    expect(Result.isSuccess(result)).toBe(true);
    if (Result.isSuccess(result)) {
      expect(result.value.title.value).toBe("Buy eggs");
      expect(result.value.status).toBe("WIP");
    }
  });

  it("rejects changing the title once the task is DONE", () => {
    const title = createTaskTitle("Buy milk");
    const nextTitle = createTaskTitle("Buy eggs");

    expect(Result.isSuccess(title)).toBe(true);
    expect(Result.isSuccess(nextTitle)).toBe(true);
    if (Result.isFailure(title) || Result.isFailure(nextTitle)) {
      return;
    }

    const readyTask = createReadyTask({ id: "task-1", title: title.value });
    const doneTask = completeTask(readyTask);

    expect(Result.isSuccess(doneTask)).toBe(true);
    if (Result.isFailure(doneTask)) {
      return;
    }

    const result = changeTaskTitle(doneTask.value, nextTitle.value);

    expect(Result.isFailure(result)).toBe(true);
    if (Result.isFailure(result)) {
      expect(result.error.name).toBe("TaskTitleLockedError");
    }
  });

  it("allows completing a READY task", () => {
    const title = createTaskTitle("Buy milk");

    expect(Result.isSuccess(title)).toBe(true);
    if (Result.isFailure(title)) {
      return;
    }

    const task = createReadyTask({ id: "task-1", title: title.value });
    const result = completeTask(task);

    expect(Result.isSuccess(result)).toBe(true);
    if (Result.isSuccess(result)) {
      expect(result.value.status).toBe("DONE");
    }
  });

  it("allows completing a WIP task", () => {
    const title = createTaskTitle("Buy milk");

    expect(Result.isSuccess(title)).toBe(true);
    if (Result.isFailure(title)) {
      return;
    }

    const readyTask = createReadyTask({ id: "task-1", title: title.value });
    const wipTask = startTask(readyTask);

    expect(Result.isSuccess(wipTask)).toBe(true);
    if (Result.isFailure(wipTask)) {
      return;
    }

    const result = completeTask(wipTask.value);

    expect(Result.isSuccess(result)).toBe(true);
    if (Result.isSuccess(result)) {
      expect(result.value.status).toBe("DONE");
    }
  });

  it("rejects completing an already DONE task", () => {
    const title = createTaskTitle("Buy milk");

    expect(Result.isSuccess(title)).toBe(true);
    if (Result.isFailure(title)) {
      return;
    }

    const readyTask = createReadyTask({ id: "task-1", title: title.value });
    const doneTask = completeTask(readyTask);

    expect(Result.isSuccess(doneTask)).toBe(true);
    if (Result.isFailure(doneTask)) {
      return;
    }

    const result = completeTask(doneTask.value);

    expect(Result.isFailure(result)).toBe(true);
    if (Result.isFailure(result)) {
      expect(result.error.name).toBe("TaskAlreadyDoneError");
    }
  });
});
