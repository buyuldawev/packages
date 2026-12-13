
import { colors } from "./utils/colors.util.js";
import type { ILogger, LogType } from "./types.js";
import { inspect } from "node:util";

const logColors: Record<LogType, string> = {
  info: colors.blue,
  success: colors.green,
  warn: colors.yellow,
  error: colors.red,
  debug: colors.gray
};

const formatMessage = (message: unknown): string => {
  if (typeof message === "string") {
    return message;
  }

  if (typeof message === "number" || typeof message === "bigint") {
    return String(message);
  }

  if (typeof message === "boolean") {
    return String(message);
  }

  if (typeof message === "symbol") {
    return message.toString();
  }

  if (typeof message === "function") {
    return `[Function: ${message.name || "anonymous"}]`;
  }

  if (message instanceof Error) {
    return message.stack || `${message.name}: ${message.message}`;
  }

  if (message === null) {
    return "null";
  }

  if (message === undefined) {
    return "undefined";
  }

  return inspect(message, {
    colors: true,
    depth: null,
    compact: false
  });
};

export const logger = ({
  message,
  type = "info"
}: ILogger): void => {
  const timestamp = new Date().toISOString();

  const color = logColors[type];
  const formattedMessage = formatMessage(message);

  const output = [
    `${colors.magenta}[${timestamp}]${colors.reset}`,
    `${color}[${type.toUpperCase()}]${colors.reset}`,
    formattedMessage
  ].join(" ");

  const methods: Record<LogType, (...args: unknown[]) => void> = {
    info: console.info,
    success: console.log,
    warn: console.warn,
    error: console.error,
    debug: console.debug
  };

  methods[type](output);
};
