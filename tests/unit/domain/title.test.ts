import { Result } from "@praha/byethrow";
import { describe, expect, it } from "vitest";
import { ZodError } from "zod";

import { createTaskTitle } from "../../../src/domain/task/title.js";

describe("createTaskTitle", () => {
  it("creates a title value object from non-empty input", () => {
    const result = createTaskTitle("Buy milk");

    expect(Result.isSuccess(result)).toBe(true);
    if (Result.isSuccess(result)) {
      expect(result.value.value).toBe("Buy milk");
    }
  });

  it("rejects blank titles", () => {
    const result = createTaskTitle("   ");

    expect(Result.isFailure(result)).toBe(true);
    if (Result.isFailure(result)) {
      expect(result.error.name).toBe("InvalidTaskTitleError");
      expect(result.error.cause).toBeInstanceOf(ZodError);
    }
  });
});
