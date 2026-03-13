import { z } from "zod";

import { InvalidTaskTitleError } from "../../shared/errors/index.js";
import { Result } from "../../shared/result/index.js";

export type TaskTitle = {
  readonly value: string;
};

const taskTitleSchema = z
  .string()
  .trim()
  .min(1)
  .transform((value) => ({ value }));

export function createTaskTitle(input: string): Result.Result<TaskTitle, InvalidTaskTitleError> {
  const parsed = taskTitleSchema.safeParse(input);
  if (!parsed.success) {
    return Result.fail(new InvalidTaskTitleError({ cause: parsed.error }));
  }

  return Result.succeed(parsed.data);
}
