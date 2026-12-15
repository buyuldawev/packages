export type LogType =
  | "info"
  | "success"
  | "warn"
  | "error"
  | "debug";

export interface ILogger {
  message: unknown;
  type?: LogType;
}