import { Result } from "@praha/byethrow";
import { describe, expect, it } from "vitest";
import { ZodError } from "zod";

import { decodeCommand } from "../../../src/presentation/cli/decode-command.js";

describe("decodeCommand", () => {
  it("decodes an add command into structured input", () => {
    const result = decodeCommand(["add", "Buy milk"]);

    expect(Result.isSuccess(result)).toBe(true);
    if (Result.isSuccess(result)) {
      expect(result.value).toEqual({
        title: "Buy milk",
        type: "AddTaskCommand",
      });
    }
  });

  it("rejects unsupported commands", () => {
    const result = decodeCommand(["remove", "1"]);

    expect(Result.isFailure(result)).toBe(true);
    if (Result.isFailure(result)) {
      expect(result.error.name).toBe("DecodeCommandError");
      expect(result.error.cause).toBeInstanceOf(ZodError);
    }
  });
});
