# AGENTS.md - OpenClaw Plugins Repository

This repository contains OpenClaw plugin documentation and implementations. OpenClaw is a self-hosted gateway that connects chat apps (WhatsApp, Telegram, Discord, iMessage, etc.) to AI agents.

## Repository Structure

- `docs/` - OpenClaw documentation (markdown files)
- `web_search/` - Web search plugin (placeholder directory)

## Build / Lint / Test Commands

Commands use `pnpm` as the package manager:

```bash
# TypeScript types, lint, and format check
pnpm check

# Run all tests
pnpm test

# Run a single test file
pnpm vitest run path/to/test.file.ts

# Run tests with coverage (70% threshold)
pnpm test:coverage

# Run e2e tests
pnpm test:e2e

# Run live provider tests (requires API keys)
pnpm test:live

# Force kill port and run tests
pnpm test:force

# Docs lint and broken link check
pnpm check:docs

# Validate npm pack contents
pnpm release:check
```

## Code Style Guidelines

### TypeScript Conventions

- Use strict TypeScript typing - avoid `any`
- Use TypeScript's built-in types (`string`, `number`, `boolean`, `object`)
- Prefer interfaces over types for object shapes
- Use `readonly` for immutable arrays and objects

### Imports

- Use absolute imports when possible
- Order imports: external libs → internal modules → relative paths
- Use named exports consistently

```typescript
// Good
import { useState, useEffect } from 'react';
import { registerChannel } from './channel';
import type { Config } from '../types';

// Avoid
import * as Utils from './utils';
```

### Naming Conventions

- **Files**: kebab-case (`web-search.ts`) or PascalCase for components (`WebSearch.tsx`)
- **Functions**: camelCase (`getConfig`)
- **Classes/Types**: PascalCase (`WebSearchPlugin`)
- **Constants**: SCREAMING_SNAKE_CASE
- **Tools**: snake_case (`web_search`)
- **Gateway methods**: `pluginId.action` (e.g., `voicecall.status`)

### Formatting

- Use 2 spaces for indentation
- Maximum line length: 100 characters
- Add trailing commas
- Use semicolons
- Use single quotes for strings

### Error Handling

- Use typed errors with custom error classes
- Always handle async errors with try/catch
- Return typed error responses from tools
- Log errors with appropriate levels (error, warn, info)

```typescript
// Good
try {
  await performAction();
} catch (err) {
  if (err instanceof ValidationError) {
    return { ok: false, error: err.message };
  }
  logger.error('Unexpected error', { err });
  throw err;
}
```

### Plugin Development

Plugins are TypeScript modules loaded at runtime via jiti. Each plugin needs:

1. `openclaw.plugin.json` - Plugin manifest with:
   - `id`, `name`, `version`
   - `configSchema` (JSON Schema)
   - `uiHints` for Control UI

2. Entry point exports:
   - Function: `(api) => { ... }`
   - Object: `{ id, name, configSchema, register(api) { ... } }`

```typescript
// Minimal plugin structure
export default function (api) {
  api.registerGatewayMethod('myplugin.status', ({ respond }) => {
    respond(true, { ok: true });
  });
}
```

### Channel Plugins

Register messaging channels under `channels.<id>`:

```typescript
api.registerChannel({
  plugin: {
    id: 'mychannel',
    meta: { label: 'MyChannel', selectionLabel: 'MyChannel (API)' },
    capabilities: { chatTypes: ['direct'] },
    config: { /* ... */ },
    outbound: { deliveryMode: 'direct', sendText: async () => ({ ok: true }) },
  },
});
```

### Agent Tools

Tools must return `{ ok: boolean; data?: T; error?: string }`:

```typescript
export const web_search = {
  name: 'web_search',
  description: 'Search the web for information',
  parameters: {
    type: 'object',
    properties: {
      query: { type: 'string', description: 'Search query' },
    },
    required: ['query'],
  },
  execute: async ({ query }) => {
    // Implementation
    return { ok: true, data: results };
  },
};
```

### Testing

- Place tests alongside source files: `src/foo.ts` → `src/foo.test.ts`
- Use Vitest for unit tests
- Use descriptive test names
- Test both success and error cases

### Config Validation

- Use JSON Schema for config validation
- Define `configSchema` in plugin manifest
- Use `uiHints` for user-friendly labels

## Documentation Style

- Use clear, concise language
- Include code examples
- Follow existing docs structure in `docs/`
- Add frontmatter with `title`, `summary`, `read_when`

## Security Considerations

- Never log secrets or API keys
- Validate all user inputs
- Use `plugins.allow` allowlists for production
- Treat plugins as trusted code (they run in-process)
