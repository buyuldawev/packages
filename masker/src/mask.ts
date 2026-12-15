
import type { MaskOptions } from "./type.js";

export const mask = (
  value: string,
  options: MaskOptions = {}
): string => {
  const {
    start = 2,
    end = 2,
    maskChar = "*"
  } = options;

  if (!value) {
    throw new Error("Value is required");
  }

  if (!Number.isInteger(start) || start < 0) {
    throw new Error("Start must be a non-negative integer");
  }

  if (!Number.isInteger(end) || end < 0) {
    throw new Error("End must be a non-negative integer");
  }

  if (maskChar.length !== 1) {
    throw new Error("Mask character must be a single character");
  }

  const visibleLength = start + end;

  if (value.length <= visibleLength) {
    return maskChar.repeat(value.length);
  }

  return (
    value.slice(0, start) +
    maskChar.repeat(value.length - visibleLength) +
    (end > 0 ? value.slice(-end) : "")
  );
};
