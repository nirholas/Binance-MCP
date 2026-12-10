<div align="center">   
  
# 🔶 Binance MCP Server 
[![npm](https://img.shields.io/npm/v/@nirholas/binance-mcp-server)](https://www.npmjs.com/package/@nirholas/binance-mcp-server)
[![Node.js](https://img.shields.io/badge/Node.js-22.20%2B%20%7C%2024.5%2B-green)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)](https://www.typescriptlang.org/)
[![MCP](https://img.shields.io/badge/MCP-1.11.0-purple)](https://modelcontextprotocol.io/)

**Binance MCP Server is an unofficial Model Context Protocol server that gives Claude, Cursor, ChatGPT and other AI agents 195 tools for the Binance.com API: spot trading, market data, wallet, staking, Simple Earn, sub-accounts, portfolio margin, mining, NFT, Pay and more.**

`npx -y @nirholas/binance-mcp-server`

[Quick Start](#-quick-start) •
[Features](#-features) •
[Configuration](#%EF%B8%8F-configuration) •
[Documentation](#-documentation) • 
[Contributing](#-contributing)

</div>

---

## 🎯 Overview

Binance MCP Server enables AI assistants like **Claude**, **ChatGPT**, and other MCP-compatible clients to interact directly with the Binance cryptocurrency exchange. Execute trades, manage portfolios, analyze markets, and automate strategies through natural language.

### Why Binance MCP?

- **Broad Coverage**: 195 tools across 18 Binance API modules
- **🔐 Secure by Design** — API credentials never leave your machine
- **⚡ Production Ready** — Built with official Binance SDKs and TypeScript
- **🔌 Universal Compatibility** — Works with Claude Desktop, Cursor, ChatGPT, and any MCP client
- **📡 Dual Transport** — STDIO for desktop apps, SSE for web applications

---

## ✨ Features

<table>
<tr>
<td width="50%">

### Trading & Markets
- **Spot Trading** — Orders, market data, account info
- **Portfolio Margin** — Unified margin accounts
- **Algo Trading** — TWAP, VP algorithms

</td>
<td width="50%">

### Earn & Invest
- **Simple Earn** — Flexible & locked products
- **Staking** — ETH & SOL staking
- **Dual Investment** — Structured products
- **VIP Loans** — Institutional lending

</td>
</tr>
<tr>
<td width="50%">

### Wallet & Transfers
- **Wallet** — Deposits, withdrawals, transfers
- **Sub-Accounts** — Multi-account management
- **Convert** — Instant asset conversion
- **Pay** — Binance Pay integration
- **Gift Cards** — Create & redeem

</td>
<td width="50%">

### Additional Services
- **Copy Trading** — Lead trader features
- **Mining** — Pool mining operations
- **NFT** — NFT marketplace
- **C2C/P2P** — Peer-to-peer trading
- **Fiat** — Fiat on/off ramps
- **Rebate** — Referral program

</td>
</tr>
</table>

---

## 🚀 Quick Start

### Prerequisites

- Node.js 22.20+ or 24.5+ (the `engines` range in package.json)
- Binance account with API credentials
- An MCP-compatible client (Claude Desktop, Cursor, etc.)

### Installation

Run it straight from npm (no clone needed):

```bash
BINANCE_API_KEY=... BINANCE_API_SECRET=... npx -y @nirholas/binance-mcp-server
```

Or build from source:

```bash
# Clone the repository
git clone https://github.com/nirholas/Binance-MCP.git
cd Binance-MCP

# Install dependencies
npm install

# Build the project
npm run build
```

### Interactive Setup

Run the setup wizard to configure your environment:

```bash
npm run init
```

This will guide you through:
- Setting up your Binance API credentials
- Choosing your transport method (STDIO/SSE)
- Configuring your MCP client

---

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
BINANCE_API_KEY=your_api_key_here
BINANCE_API_SECRET=your_api_secret_here
```

> **🔒 Security Note:** Never commit your `.env` file. It's already in `.gitignore`.

### Running the Server

#### STDIO Transport (Claude Desktop, Cursor)

```bash
npm run start
```

#### SSE Transport (ChatGPT, Web Apps)

```bash
npm run start:sse
```

The SSE server listens on `127.0.0.1:3002` and answers only requests addressed to a loopback name. Set `PORT` and `HOST` to change where it listens, and `ALLOWED_ORIGINS` (comma separated) to give named browser origins CORS access; with no list, cross-origin browser pages get no access.

#### Development Mode (Hot Reload)

```bash
npm run dev      # STDIO
npm run dev:sse  # SSE
```

---

## 🖥️ Client Configuration

### Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "binance": {
      "command": "npx",
      "args": ["-y", "@nirholas/binance-mcp-server"],
      "env": {
        "BINANCE_API_KEY": "your_api_key",
        "BINANCE_API_SECRET": "your_api_secret"
      }
    }
  }
}
```

### Cursor

Add to `~/.cursor/mcp.json` (or `.cursor/mcp.json` in a project):

```json
{
  "mcpServers": {
    "binance": {
      "command": "npx",
      "args": ["-y", "@nirholas/binance-mcp-server"],
      "env": {
        "BINANCE_API_KEY": "your_api_key",
        "BINANCE_API_SECRET": "your_api_secret"
      }
    }
  }
}
```

### Claude Code

```bash
claude mcp add binance \
  -e BINANCE_API_KEY=your_api_key \
  -e BINANCE_API_SECRET=your_api_secret \
  -- npx -y @nirholas/binance-mcp-server
```

Or install the plugin from this repository, which also adds a trading-safety skill: `/plugin marketplace add nirholas/Binance-MCP`, then `/plugin install binance-mcp@binance-mcp`. Export `BINANCE_API_KEY` and `BINANCE_API_SECRET` in your shell before starting Claude Code.

### ChatGPT (via SSE)

1. Start the SSE server: `npm run start:sse`
2. Connect to `http://localhost:3002/sse`

---

## 📖 Usage Examples

### Check Account Balance

```
"What's my current Binance account balance?"
```

### Place a Market Order

```
"Buy 0.01 BTC at market price"
```

### Get Market Data

```
"Show me the order book for BTCUSDT with 20 levels"
```

### Earn Yield

```
"Which Simple Earn flexible products are available for USDT?"
```

### Run a TWAP Order

```
"Sell 0.5 BTC over the next 2 hours with a TWAP algo order"
```

---

## 📊 Module Coverage

| Module | Tools | Description |
|--------|------:|-------------|
| Wallet | 40 | Deposits, withdrawals, transfers, asset management |
| Spot | 29 | Market data, trading, order management |
| Staking | 22 | ETH, SOL and other staking products |
| Sub-Account | 21 | Sub-account creation and management |
| Portfolio Margin | 14 | Unified margin account management |
| Mining | 13 | Mining pool statistics and earnings |
| Algo Trading | 11 | TWAP and volume-participation orders |
| Convert | 9 | Instant asset conversion |
| VIP Loan | 9 | Institutional lending |
| Gift Card | 7 | Gift card creation and redemption |
| Dual Investment | 5 | Structured yield products |
| Simple Earn | 4 | Flexible and locked savings products |
| NFT | 4 | NFT deposits, withdrawals and transactions |
| Copy Trading | 2 | Lead trader status and symbols |
| Fiat | 2 | Fiat deposit and withdrawal history |
| C2C/P2P | 1 | Peer-to-peer trade history |
| Pay | 1 | Binance Pay transaction history |
| Rebate | 1 | Referral rebate history |

**Total: 195 tools**, counted from the modules registered in `src/binance.ts`.

Not yet available: USD-M and COIN-M futures, cross and isolated margin, options, Auto-Invest and Crypto Loans. Their tool files are in `src/tools/`, but they are not registered because the matching Binance SDK packages do not exist or no longer match the API (see the note in `src/binance.ts` and [REMOVED_TOOLS.md](./REMOVED_TOOLS.md)).

---

## 🏗️ Project Structure

```
Binance-MCP/
├── src/
│   ├── index.ts                 # Entry point
│   ├── binance.ts               # Module registration
│   ├── init.ts                  # Setup wizard
│   ├── config/
│   │   ├── binanceClient.ts     # API clients with signing
│   │   └── client.ts            # HTTP utilities
│   ├── server/
│   │   ├── base.ts              # Base MCP server
│   │   ├── stdio.ts             # STDIO transport
│   │   └── sse.ts               # SSE transport
│   ├── modules/                 # API module definitions
│   │   ├── spot/
│   │   ├── margin/
│   │   ├── futures-usdm/
│   │   ├── futures-coinm/
│   │   └── ... (24 modules)
│   ├── tools/                   # Tool implementations
│   │   ├── binance-spot/
│   │   ├── binance-margin/
│   │   ├── binance-futures-usdm/
│   │   └── ... (24 tool sets)
│   └── utils/
│       └── logger.ts
├── docs/
│   ├── QUICK_START.md           # Getting started guide
│   └── TOOLS_REFERENCE.md       # Every registered tool (npm run docs:tools)
├── build/                       # Compiled JavaScript
├── package.json
├── tsconfig.json
└── config.json                  # Runtime configuration
```

---

## 🛠️ Development

### Build

```bash
npm run build
```

### Type Check

```bash
npx tsc --noEmit
```

### Test with MCP Inspector

```bash
npm run test
```

### Adding New Tools

1. Create tool file in `src/tools/binance-{module}/`
2. Export registration function
3. Import and register in module's `index.ts`
4. Register module in `src/binance.ts`

---

## 📚 Documentation

| Resource | Description |
|----------|-------------|
| [Documentation site](https://binance-mcp.modelcontextprotocol.name) | Hosted docs |
| [Quick Start Guide](./docs/QUICK_START.md) | Get running in 5 minutes |
| [Tools Reference](./docs/TOOLS_REFERENCE.md) | All 195 tools with parameters, generated from the source |
| [Security guide](./docs/SECURITY.md) | API key permissions and safe use |
| [Binance API Docs](https://developers.binance.com/docs/) | Official Binance documentation |
| [MCP Specification](https://modelcontextprotocol.io/) | Model Context Protocol spec |

---

## ❓ FAQ

### What is Binance MCP Server?
An unofficial [Model Context Protocol](https://modelcontextprotocol.io/) server that exposes the Binance.com REST API as 195 tools an AI assistant can call: spot orders and market data, wallet transfers, staking, Simple Earn, sub-accounts, portfolio margin, algo orders, mining, NFT, Pay and more.

### Is this an official Binance product?
No. It is an independent community project, not affiliated with or endorsed by Binance. It calls Binance's public API with your own API key.

### How do I add it to Claude Desktop or Cursor?
Add an `mcpServers` entry that runs `npx -y @nirholas/binance-mcp-server` with `BINANCE_API_KEY` and `BINANCE_API_SECRET` in `env` (see [Client Configuration](#%EF%B8%8F-client-configuration)).

### Do I need an API key?
For anything tied to your account (balances, orders, transfers, staking) yes: signed requests fail without `BINANCE_API_SECRET`. Public market-data tools such as ticker prices and order books are sent without a key.

### Does it support futures, margin or options?
Not yet. Those tool files exist in `src/tools/`, but they are not registered, because the Binance SDK packages they were written against do not exist or no longer match the API. The [Module Coverage](#-module-coverage) table lists what is live.

### Why do I get "Service unavailable from a restricted location"?
Binance.com refuses API requests from regions its terms exclude, including the United States. The server passes Binance's reply through unchanged. Binance.US accounts need a server built for the Binance.US API instead.

### Is my API key safe?
The key stays in your local environment and is only sent to Binance to sign requests. Create a key with IP restrictions and no withdrawal permission unless you need it. See [SECURITY.md](./SECURITY.md).

### Can it run as a remote server?
Yes. `npm run start:sse` serves SSE on `127.0.0.1:3002`; set `PORT`, `HOST` and `ALLOWED_ORIGINS` to expose it deliberately.

---

## ⚠️ Disclaimer

This software is provided for educational and informational purposes only. It is an independent community project and is not affiliated with, endorsed by, or supported by Binance.

- **Not Financial Advice** — This tool does not provide financial, investment, or trading advice
- **Use at Your Own Risk** — Cryptocurrency trading involves substantial risk of loss
- **API Security** — Protect your API credentials; use IP restrictions and withdrawal limits
- **No Warranty** — The software is provided "as is" without warranty of any kind

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

Copyright 2026 nirholas. All rights reserved. The [LICENSE](LICENSE) file grants no use, copying or distribution rights without the copyright owner's written permission. Contact the owner through [GitHub](https://github.com/nirholas) to ask for a license.

---

## 👤 Author

**nich** — [@nichxbt](https://x.com/nichxbt)

---

---

## 🌐 Live HTTP Deployment

**Binance MCP** is deployed and accessible over HTTP via [MCP Streamable HTTP](https://modelcontextprotocol.io/specification/2025-03-26/basic/transports#streamable-http) transport — no local installation required.

**Endpoint:**
```
https://modelcontextprotocol.name/mcp/binance-mcp
```

### Connect from any MCP Client

Add to your MCP client configuration (Claude Desktop, Cursor, etc.):

```json
{
  "mcpServers": {
    "binance-mcp": {
      "type": "http",
      "url": "https://modelcontextprotocol.name/mcp/binance-mcp"
    }
  }
}
```

### Available Tools (6)

| Tool | Description |
|------|-------------|
| `get_ticker_price` | Get trading pair price |
| `get_24h_stats` | 24h statistics |
| `get_order_book` | Order book depth |
| `get_recent_trades` | Recent trades |
| `get_klines` | Candlestick data |
| `list_all_symbols` | List trading pairs |

### Example Requests

**Get trading pair price:**
```bash
curl -X POST https://modelcontextprotocol.name/mcp/binance-mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_ticker_price","arguments":{"symbol":"BTCUSDT"}}}'
```

**24h statistics:**
```bash
curl -X POST https://modelcontextprotocol.name/mcp/binance-mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_24h_stats","arguments":{"symbol":"ETHUSDT"}}}'
```

**Order book depth:**
```bash
curl -X POST https://modelcontextprotocol.name/mcp/binance-mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_order_book","arguments":{"symbol":"BTCUSDT","limit":5}}}'
```

### List All Tools

```bash
curl -X POST https://modelcontextprotocol.name/mcp/binance-mcp \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

### Also Available On

- **All 27 MCP servers** — See the full catalog at [modelcontextprotocol.name](https://modelcontextprotocol.name)

> Powered by [modelcontextprotocol.name](https://modelcontextprotocol.name) — the open MCP HTTP gateway

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nirholas/Binance-MCP&type=Date)](https://star-history.com/#nirholas/Binance-MCP&Date)

## Documentation

Full documentation site: **https://binance-mcp.modelcontextprotocol.name/**

- [Getting started](docs/getting-started.md) covers install and first run.
- [Examples](docs/examples.md) has copy-paste snippets.

<!-- nirholas:watermark -->

---

<p align="center">
  Built by <a href="https://github.com/nirholas"><b>nirholas</b></a> · <a href="https://x.com/nichxbt">@nichxbt</a> · <a href="https://github.com/nirholas">github.com/nirholas</a>
</p>

<!-- /nirholas:watermark -->
