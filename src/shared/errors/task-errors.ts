import { ErrorFactory } from "@praha/error-factory";

export class DecodeCommandError extends ErrorFactory({
  name: "DecodeCommandError",
  message: ({ reason }) => `Failed to decode CLI command: ${reason}`,
  fields: ErrorFactory.fields<{ reason: string }>(),
}) {}

export class InvalidTaskTitleError extends ErrorFactory({
  name: "InvalidTaskTitleError",
  message: "Task title must not be blank.",
}) {}

export class RepositoryWriteError extends ErrorFactory({
  name: "RepositoryWriteError",
  message: ({ reason }) => `Failed to persist task: ${reason}`,
  fields: ErrorFactory.fields<{ reason: string }>(),
}) {}

export class TaskAlreadyDoneError extends ErrorFactory({
  name: "TaskAlreadyDoneError",
  message: "Task is already done.",
}) {}

export class TaskTitleLockedError extends ErrorFactory({
  name: "TaskTitleLockedError",
  message: "Cannot change the title of a completed task.",
}) {}
