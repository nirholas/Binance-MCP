# Binance MCP Server: agent guide

Binance MCP Server is an unofficial Model Context Protocol server (TypeScript, Node.js 22.20+ or 24.5+) that exposes 195 Binance.com API tools. npm package: `@nirholas/binance-mcp-server`, bin `binance-mcp`.

## Commands

```bash
npm install          # dependencies
npm run build        # tsc into build/ (must pass with no errors)
npm run test:unit    # tsx --test test/*.test.ts
npm run dev          # tsx watch src/index.ts (stdio)
npm run start        # node build/index.js (stdio)
npm run start:sse    # node build/index.js --sse (127.0.0.1:3002, endpoint /sse)
npm run test         # MCP Inspector against src/index.ts
npm run docs:tools   # regenerate docs/TOOLS_REFERENCE.md from the registered tools
```

## Layout

- `src/index.ts` entry point. `src/server/` has the stdio and SSE transports. `src/binance.ts` registers every module; only modules imported there are live.
- `src/modules/<name>/` module registration. `src/tools/binance-<name>/` tool implementations. `src/config/binanceClient.ts` builds the SDK clients and reads `BINANCE_API_KEY` and `BINANCE_API_SECRET`.
- Tool trees not imported in `src/binance.ts` (futures, margin, options, Auto-Invest, Crypto Loans, the Binance.US sets) are unregistered. See `REMOVED_TOOLS.md`.
- `docs/` is the documentation site, deployed as static files to Cloudflare Pages (`docs/DEPLOYMENT.md`). `plugins/binance-mcp/` is the Claude Code plugin. `demo/` is a separate Cloudflare Workers demo with its own `package.json`. `archive/` holds retired documentation.

## Rules

- stdout is the JSON-RPC channel in stdio mode. Log to stderr only (`src/utils/logger.ts`).
- Order, transfer and withdrawal tools act on the real account behind the API key. Never call them from tests, and never commit keys.
- When you add or remove a tool, update the counts in `README.md`, `package.json`, `server.json`, `llms.txt`, `llms-full.txt`, `docs/` and run `npm run docs:tools`. `test/consistency.test.ts` fails when a stated count differs from what the server registers.
- The `LICENSE` file is all rights reserved. Do not describe the project as open source or MIT licensed.
