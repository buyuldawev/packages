# @buyuldawevv/logger

A lightweight, simple, and colorful logger for Node.js and TypeScript applications.

Display log messages with timestamps, ANSI terminal colors, and support for different JavaScript data types.

## Installation

```bash
npm install @buyuldawevv/logger
```

## Usage

Import the logger:

```typescript
import { logger } from "@buyuldawevv/logger";
```

### Log Messages

The logger supports five log types.

**Info**

```typescript
logger({
  message: "Application started",
  type: "info"
});
```

**Success**

```typescript
logger({
  message: "User successfully registered",
  type: "success"
});
```

**Warning**

```typescript
logger({
  message: "API response is slow",
  type: "warn"
});
```

**Error**

```typescript
logger({
  message: "Database connection failed",
  type: "error"
});
```

**Debug**

```typescript
logger({
  message: "Debug information",
  type: "debug"
});
```

## Supported Message Types

The `message` property accepts different JavaScript values.

**String**

```typescript
logger({
  message: "Hello, world!"
});
```

**Number and Boolean**

```typescript
logger({ message: 200 });
logger({ message: true });
```

**Object and Array**

```typescript
logger({
  message: {
    id: 1,
    name: "Ali",
    active: true
  }
});

logger({
  message: ["Node.js", "TypeScript", "Express"]
});
```

**Error**

```typescript
logger({
  message: new Error("Something went wrong"),
  type: "error"
});
```

Other JavaScript values, including `null`, `undefined`, `bigint`, `symbol`, and functions, can also be passed as messages.

## Default Log Type

If the `type` property is omitted, the logger automatically uses `info`.

```typescript
logger({
  message: "Server is running"
});
```

## Log Types & Colors

Each log type has its own ANSI terminal color.

| Log Type | Color | ANSI Code |
|---|---|---|
| `info` | Blue | `\x1b[34m` |
| `success` | Green | `\x1b[32m` |
| `warn` | Yellow | `\x1b[33m` |
| `error` | Red | `\x1b[31m` |
| `debug` | Gray | `\x1b[90m` |

Additional formatting:

| Element | Color | ANSI Code |
|---|---|---|
| Timestamp | Magenta | `\x1b[35m` |
| Reset | Default | `\x1b[0m` |

## Output Example

```text
[2026-12-12T00:00:00.000Z] [INFO] Application started
[2026-12-12T00:00:01.000Z] [SUCCESS] User successfully registered
[2026-12-12T00:00:02.000Z] [WARN] API response is slow
[2026-12-12T00:00:03.000Z] [ERROR] Database connection failed
[2026-12-12T00:00:04.000Z] [DEBUG] Debug information
```

Each log message includes:

- ISO 8601 timestamp
- Uppercase log type
- Formatted message content
- ANSI terminal color formatting

## TypeScript Support

The package includes TypeScript type definitions.

Import types when needed:

```typescript
import { logger } from "@buyuldawevv/logger";
import type { ILogger, LogType } from "@buyuldawevv/logger";
```

## API Reference

### `logger(options)`

| Property | Type | Required | Default |
|---|---|---|---|
| `message` | `unknown` | Yes | — |
| `type` | `LogType` | No | `"info"` |

### `LogType`

```typescript
type LogType =
  | "info"
  | "success"
  | "warn"
  | "error"
  | "debug";
```

### `ILogger`

```typescript
interface ILogger {
  message: unknown;
  type?: LogType;
}
```

## Requirements

- Node.js
- JavaScript or TypeScript
- An ANSI-compatible terminal for colored output

## License

This project is licensed under the [MIT License](LICENSE).

---

**Author:** [@buyuldawevv](https://www.npmjs.com/~buyuldawevv)

**Package:** [@buyuldawevv/logger](https://www.npmjs.com/package/@buyuldawevv/logger)