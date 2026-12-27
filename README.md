 <div align="center">

## Building small tools. Solving everyday problems.

A collection of lightweight JavaScript and TypeScript utilities developed and maintained by **[@buyuldawevv](https://github.com/buyuldawevv)**.

[![GitHub](https://img.shields.io/badge/GitHub-buyuldawevv-181717?style=flat-square&logo=github)](https://github.com/buyuldawevv)
[![npm](https://img.shields.io/badge/npm-packages-CB3837?style=flat-square&logo=npm&logoColor=white)](https://www.npmjs.com/~buyuldawevv)
[![TypeScript](https://img.shields.io/badge/TypeScript-supported-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

</div>

---

## Overview

This repository serves as a central collection of my open-source npm packages.

Each package is independently developed, versioned, and published to npm. The goal is to create practical, reusable, and developer-friendly tools that simplify everyday development tasks.

## Packages

### 01. `@buyuldawevv/logger`

[![GitHub repo](https://img.shields.io/badge/GitHub-Repository-181717?style=flat-square&logo=github)](https://github.com/buyuldawev/logger.pkg)
[![npm version](https://img.shields.io/npm/v/@buyuldawevv/logger?style=flat-square)](https://www.npmjs.com/package/@buyuldawevv/logger)
[![npm downloads](https://img.shields.io/npm/dm/@buyuldawevv/logger?style=flat-square)](https://www.npmjs.com/package/@buyuldawevv/logger)
[![License](https://img.shields.io/npm/l/@buyuldawevv/logger?style=flat-square)](https://www.npmjs.com/package/@buyuldawevv/logger)


**A lightweight, simple, and colorful logger for Node.js and TypeScript applications.**

Provides structured console logging with timestamps, ANSI terminal colors, and support for different JavaScript data types.

**Features**
- Five log levels: `info`, `success`, `warn`, `error`, `debug`.
- Automatic ISO 8601 timestamps.
- Colorful terminal output.
- Supports strings, numbers, objects, arrays, errors, and other JavaScript values.
- TypeScript type definitions.

**Installation**

```bash
npm install @buyuldawevv/logger
```

**Quick Example**

```typescript
import { logger } from "@buyuldawevv/logger";

logger({
  message: "Application started",
  type: "success"
});

logger({
  message: "Database connection failed",
  type: "error"
});
```

**Links**

- [npm Package](https://www.npmjs.com/package/@buyuldawevv/logger)
- [GitHub Repository](https://github.com/buyuldawev/logger.pkg)

---

### 02. `@buyuldawevv/masker`

[![GitHub repo](https://img.shields.io/badge/GitHub-Repository-181717?style=flat-square&logo=github)](https://github.com/buyuldawev/masker.pkg)
[![npm version](https://img.shields.io/npm/v/@buyuldawevv/masker?style=flat-square)](https://www.npmjs.com/package/@buyuldawevv/masker)
[![npm downloads](https://img.shields.io/npm/dm/@buyuldawevv/masker?style=flat-square)](https://www.npmjs.com/package/@buyuldawevv/masker)
[![License](https://img.shields.io/npm/l/@buyuldawevv/masker?style=flat-square)](https://www.npmjs.com/package/@buyuldawevv/masker)

**A lightweight and flexible number masking utility for JavaScript and TypeScript applications.**

Helps hide sensitive numeric information such as phone numbers, wallet numbers, account numbers, and other private identifiers.

**Features**
- Customizable visible characters.
- Configurable masking character.
- Phone number masking.
- Wallet and account number masking.
- Simple function-based API.
- TypeScript support.

**Installation**

```bash
npm install @buyuldawevv/masker
```

**Quick Example**

```typescript
import { mask } from "@buyuldawevv/masker";

mask("1234567890");
// "12******90"

mask("+998901234567", {
  start: 4,
  end: 4
});
// "+998******4567"
```

**Links**

- [npm Package](https://www.npmjs.com/package/@buyuldawevv/masker)
- [GitHub Repository](https://github.com/buyuldawev/masker.pkg)

---

## Tech Stack

| Technology | Purpose |
|---|---|
| TypeScript | Development |
| JavaScript | Runtime compatibility |
| Node.js | Runtime environment |
| npm | Package distribution |

## Philosophy

I believe useful developer tools don't have to be complicated.

My approach to building packages:

- **Simplicity** — straightforward APIs and minimal configuration.
- **Reusability** — tools that work across different projects.
- **Type Safety** — TypeScript support and predictable interfaces.
- **Practicality** — solving real development problems.

## Contributing

Suggestions, bug reports, and contributions are welcome.

If you find an issue or have an idea for improvement, feel free to open an issue in the corresponding package repository.

## Author

<div align="center">

**Yuldawevv**

Software Developer · Open Source Enthusiast

[GitHub](https://github.com/buyuldawevv) · [npm](https://www.npmjs.com/~buyuldawevv)

---

*Built with curiosity. Shared with the community.*

</div>