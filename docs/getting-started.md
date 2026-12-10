# Getting started with Binance MCP

Binance MCP Server is an unofficial Model Context Protocol server that gives AI agents 195 tools for the Binance.com API.

## Install

```bash
BINANCE_API_KEY=your_api_key BINANCE_API_SECRET=your_api_secret npx -y @nirholas/binance-mcp-server
```

Public market-data tools work without a key. Account, trading and wallet tools need `BINANCE_API_KEY` and `BINANCE_API_SECRET`. Node.js 22.20 or newer, or 24.5 or newer, is required.

## Connect a client

See the [quick start](./QUICK_START.md) for Claude Desktop, Cursor and Claude Code configuration.

## Work on the source

```bash
git clone https://github.com/nirholas/Binance-MCP.git
cd Binance-MCP
npm install
npm run build
```

| Command | Runs |
|---|---|
| `npm run start` | `node build/index.js` (stdio) |
| `npm run start:sse` | `node build/index.js --sse` |
| `npm run dev` | `tsx watch src/index.ts` |
| `npm run build` | `tsc` |
| `npm run test` | The MCP Inspector against `src/index.ts` |
| `npm run test:unit` | The unit tests in `test/` |
| `npm run docs:tools` | Regenerates the [tools reference](./TOOLS_REFERENCE.md) |

## Next steps

- [Examples](./examples.md) shows prompts and the tools they call.
- The [tools reference](./TOOLS_REFERENCE.md) lists every tool and its parameters.
- Found a problem? [Open an issue](https://github.com/nirholas/Binance-MCP/issues).
