import type { TaskTitle } from "./title.js";

export type TaskBase = {
  readonly id: string;
  readonly title: TaskTitle;
};

export type ReadyTask = TaskBase & {
  readonly status: "READY";
};

export type WipTask = TaskBase & {
  readonly status: "WIP";
};

export type DoneTask = TaskBase & {
  readonly status: "DONE";
};

export type EditableTask = ReadyTask | WipTask;

export type Task = ReadyTask | WipTask | DoneTask;
