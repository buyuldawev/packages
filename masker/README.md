# @buyuldawevv/masker

A lightweight and flexible number masking utility for JavaScript and TypeScript applications.

Easily hide sensitive numeric information such as phone numbers, wallet numbers, account numbers, and other private identifiers.

## Installation

```bash
npm install @buyuldawevv/masker
```

Or using pnpm:

```bash
pnpm add @buyuldawevv/masker
```

## Usage

Import the `mask` function:

```typescript
import { mask } from "@buyuldawevv/masker";
```

### Basic Usage

```typescript
mask("1234567890");

// "12******90"
```

### Custom Masking

You can customize the number of visible characters and the masking character.

```typescript
mask("1234567890123456", {
  start: 4,
  end: 4,
  maskChar: "*"
});

// "1234********3456"
```

### Phone Number Masking

```typescript
mask("+998901234567", {
  start: 4,
  end: 4
});

// "+998******4567"
```

### Wallet Number Masking

```typescript
mask("1234567890123456", {
  start: 4,
  end: 4
});

// "1234********3456"
```

## Options

| Option | Type | Default | Description |
|---|---|---|---|
| `start` | `number` | `2` | Number of visible characters at the beginning |
| `end` | `number` | `2` | Number of visible characters at the end |
| `maskChar` | `string` | `"*"` | Character used for masking |

## API

### `mask(value, options?)`

Masks a string by hiding a specified number of characters.

**Parameters:**

- `value` (`string`) — The original value.
- `options` (`MaskOptions`, optional) — Masking configuration.

**Returns:** `string`

## TypeScript Support

Built with TypeScript and includes type declarations.

```typescript
import { mask, type MaskOptions } from "@buyuldawevv/masker";

const options: MaskOptions = {
  start: 3,
  end: 3,
  maskChar: "#"
};

const result = mask("1234567890", options);

// "123####890"
```

## Error Handling

The function throws an error when:

- The input value is empty.
- `start` or `end` is not a non-negative integer.
- `maskChar` is not a single character.

## Important Note

This package provides visual masking, not cryptographic hashing or encryption.

The original value is not encrypted or securely stored. Masking should not be considered a replacement for proper data protection.

## License

MIT © [@buyuldawevv](https://www.npmjs.com/~buyuldawevv)

## Packages

**Logger:** [@buyuldawevv/logger](https://www.npmjs.com/package/@buyuldawevv/logger)
**Masker:** [@buyuldawevv/masker](https://www.npmjs.com/package/@buyuldawevv/masker)