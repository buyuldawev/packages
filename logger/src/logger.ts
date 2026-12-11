import { colors } from "./utils/colors.util.js";
import type { ILogger, LogType } from "./types.js";

const logColors: Record<LogType, string> = {
  info: colors.blue,
  success: colors.green,
  warn: colors.yellow,
  error: colors.red,
  debug: colors.gray
};

export const logger = ({
  message,
  type = "info"
}: ILogger): void => {
  const timestamp = new Date().toISOString();

  const color = logColors[type];

  const output = [
    `${colors.magenta}[${timestamp}]${colors.reset}`,
    `${color}[${type.toUpperCase()}]${colors.reset}`,
    message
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