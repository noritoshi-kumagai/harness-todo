import { z } from "zod";

import { DecodeCommandError } from "../../shared/errors/index.js";
import { Result } from "../../shared/result/index.js";

export type AddTaskCommand = {
  readonly type: "AddTaskCommand";
  readonly title: string;
};

const addTaskCommandSchema = z
  .array(z.string())
  .min(2)
  .transform((argv, context) => {
    const [command, ...rest] = argv;
    if (command !== "add") {
      context.addIssue({
        code: "custom",
        message: "unsupported command",
      });

      return z.NEVER;
    }

    return {
      title: rest.join(" "),
      type: "AddTaskCommand" as const,
    };
  });

export function decodeCommand(argv: string[]): Result.Result<AddTaskCommand, DecodeCommandError> {
  const parsed = addTaskCommandSchema.safeParse(argv);
  if (!parsed.success) {
    return Result.fail(
      new DecodeCommandError({ cause: parsed.error, reason: "invalid add task command" }),
    );
  }

  return Result.succeed(parsed.data);
}
