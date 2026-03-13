import { Result } from "@praha/byethrow";
import { describe, expect, it, vi } from "vitest";

import { addTask } from "../../../src/application/task/add-task.js";

describe("addTask", () => {
  it("creates a ready task and persists it through the repository port", async () => {
    const save = vi.fn(async (task) => Result.succeed(task));

    const result = await addTask(
      {
        createId: () => "task-1",
        repository: { save },
      },
      { title: "Buy milk" },
    );

    expect(Result.isSuccess(result)).toBe(true);
    expect(save).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledWith(
      expect.objectContaining({
        id: "task-1",
        status: "READY",
      }),
    );
  });
});
