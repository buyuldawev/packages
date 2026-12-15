import { logger } from "./logger.js";

export { logger } from "./logger.js";

export type {
  ILogger,
  LogType
} from "./types.js";

logger({message: ["nodejs", "express ts"]})