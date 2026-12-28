 <div align="center">

# Open Source Packages

### Building small tools. Solving everyday problems.

A collection of lightweight JavaScript and TypeScript utilities developed and maintained by **[@buyuldawevv](https://github.com/buyuldawev)**.

[![GitHub](https://img.shields.io/badge/GitHub-buyuldawev-4a95f7?logo=github&logoColor=white)](https://github.com/buyuldawev)
[![npm](https://img.shields.io/badge/npm-%40buyuldawevv-green?logo=npm&logoColor=white)](https://www.npmjs.com/~buyuldawevv)

</div>

---

## Overview

This repository serves as a central collection of my open-source npm packages.

Each package is independently developed, versioned, and published to npm. The goal is to create practical, reusable, and developer-friendly tools that simplify everyday development tasks.

## Packages

### 01. @buyuldawevv/logger

A lightweight, simple, and colorful logger for Node.js and TypeScript applications.

Provides structured console logging with ISO 8601 timestamps, ANSI terminal colors, and support for different JavaScript data types.

[![npm version](https://img.shields.io/npm/v/@buyuldawevv/logger?color=green&logo=npm&logoColor=white)](https://www.npmjs.com/package/@buyuldawevv/logger)
[![npm downloads](https://img.shields.io/npm/dm/@buyuldawevv/logger?color=green&logo=npm&logoColor=white)](https://www.npmjs.com/package/@buyuldawevv/logger)
[![License](https://img.shields.io/npm/l/@buyuldawevv/logger?color=green)](https://github.com/buyuldawev/logger.pkg/blob/main/LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-4a95f7?logo=github&logoColor=white)](https://github.com/buyuldawev/logger.pkg)

**Features**

- Five log levels: `info`, `success`, `warn`, `error`, and `debug`.
- Automatic ISO 8601 timestamps.
- Colorful ANSI terminal output.
- Supports strings, numbers, objects, arrays, errors, and other JavaScript values.
- TypeScript type definitions.
- Simple function-based API.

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

### 02. @buyuldawevv/masker

A lightweight and flexible number masking utility for JavaScript and TypeScript applications.

Helps hide sensitive numeric information such as phone numbers, wallet numbers, account numbers, and other private identifiers.

[![npm version](https://img.shields.io/npm/v/@buyuldawevv/masker?color=green&logo=npm&logoColor=white)](https://www.npmjs.com/package/@buyuldawevv/masker)
[![npm downloads](https://img.shields.io/npm/dm/@buyuldawevv/masker?color=green&logo=npm&logoColor=white)](https://www.npmjs.com/package/@buyuldawevv/masker)
[![License](https://img.shields.io/npm/l/@buyuldawevv/masker?color=green)](https://github.com/buyuldawev/masker.pkg/blob/main/LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-4a95f7?logo=github&logoColor=white)](https://github.com/buyuldawev/masker.pkg)

**Features**

- Configurable visible characters.
- Custom masking character.
- Phone number masking.
- Wallet and account number masking.
- Simple function-based API.
- TypeScript type definitions.
- Input validation.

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

### 03. @buyuldawevv/gen

A lightweight and secure universal generator for JavaScript and TypeScript applications.

Provides a collection of generators for creating random IDs, UUIDs, numeric identifiers, formatted card identifiers, custom identifiers, and predefined entity IDs.

[![npm version](https://img.shields.io/npm/v/@buyuldawevv/gen?color=green&logo=npm&logoColor=white)](https://www.npmjs.com/package/@buyuldawevv/gen)
[![npm downloads](https://img.shields.io/npm/dm/@buyuldawevv/gen?color=green&logo=npm&logoColor=white)](https://www.npmjs.com/package/@buyuldawevv/gen)
[![License](https://img.shields.io/npm/l/@buyuldawevv/masker?color=green)](https://github.com/buyuldawev/masker.pkg/blob/main/LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-4a95f7?logo=github&logoColor=white)](https://github.com/buyuldawev/gen.pkg)

**Features**

- Random alphanumeric ID generation.
- UUID v4 generation.
- Numeric identifier generation.
- Formatted card identifier generation.
- Custom alphabets, prefixes, and suffixes.
- Predefined entity generators for users, wallets, orders, and transactions.
- Cryptographically secure randomness using Node.js `crypto` APIs.
- TypeScript type definitions.
- Simple function-based API.

**Installation**

```bash
npm install @buyuldawevv/gen
```

**Quick Example**

```typescript
import { gen } from "@buyuldawevv/gen";

// Generate a random ID
const id = gen.id();

// Generate a UUID
const uuid = gen.uuid();

// Generate a numeric identifier
const numeric = gen.numeric(8);

// Generate a card identifier
const card = gen.card();

// Generate entity IDs
const userId = gen.entity.user();
const walletId = gen.entity.wallet();
const orderId = gen.entity.order();
const transactionId = gen.entity.transaction();

console.log({
  id,
  uuid,
  numeric,
  card,
  userId,
  walletId,
  orderId,
  transactionId
});
```

**Links**

- [npm Package](https://www.npmjs.com/package/@buyuldawevv/gen)
- [GitHub Repository](https://github.com/buyuldawev/gen.pkg)

---

## Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Package development |
| JavaScript | Runtime compatibility |
| Node.js | Runtime environment |
| Node.js Crypto | Secure random generation |
| npm | Package distribution |

## Development Philosophy

I believe useful developer tools don't have to be complicated.

My approach to building packages:

- **Simplicity** — straightforward APIs and minimal configuration.
- **Reusability** — tools that work across different projects.
- **Type Safety** — TypeScript support and predictable interfaces.
- **Practicality** — solving real development problems.
- **Maintainability** — clean and understandable code.

## Contributing

Suggestions, bug reports, and contributions are welcome.

If you find an issue or have an idea for improvement, feel free to open an issue in the corresponding package repository.

## Author

<div align="center">

### Yuldawevv

Software Developer · Open Source Enthusiast

[![GitHub](https://img.shields.io/badge/GitHub-buyuldawev-4a95f7?logo=github&logoColor=white)](https://github.com/buyuldawev)
[![npm](https://img.shields.io/badge/npm-%40buyuldawevv-green?logo=npm&logoColor=white)](https://www.npmjs.com/~buyuldawevv)

---

**Built with curiosity. Shared with the community.**

</div>