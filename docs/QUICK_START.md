# Binance MCP quick start

Binance MCP Server is an unofficial Model Context Protocol server that gives AI agents 195 tools for the Binance.com API. This page gets it running in a few minutes.

## Requirements

- Node.js 22.20 or newer, or 24.5 or newer (the `engines` range in `package.json`).
- A Binance.com API key and secret for anything tied to your account. Public market-data tools need none.
- An MCP client such as Claude Desktop, Cursor or Claude Code.
- A location Binance.com serves. Binance refuses API requests from regions its terms exclude, including the United States, and the server passes that reply through unchanged.

## Run it from npm

```bash
BINANCE_API_KEY=your_api_key BINANCE_API_SECRET=your_api_secret npx -y @nirholas/binance-mcp-server
```

The server speaks MCP over stdio by default. `npx -y @nirholas/binance-mcp-server --help` lists the options.

## Add it to a client

Claude Desktop (`claude_desktop_config.json`) and Cursor (`~/.cursor/mcp.json`) use the same entry:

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

Claude Code:

```bash
claude mcp add binance \
  -e BINANCE_API_KEY=your_api_key \
  -e BINANCE_API_SECRET=your_api_secret \
  -- npx -y @nirholas/binance-mcp-server
```

## Build from source

```bash
git clone https://github.com/nirholas/Binance-MCP.git
cd Binance-MCP
npm install
npm run build
npm run start
```

Create a `.env` file in the project root with `BINANCE_API_KEY` and `BINANCE_API_SECRET`, or run `npm run init` for the setup wizard. Use `npm run start:sse` for the SSE transport, which listens on `127.0.0.1:3002` (`PORT`, `HOST` and `ALLOWED_ORIGINS` change that) and serves `http://localhost:3002/sse`.

## Things to ask

Each prompt is answered by calling the tools named beside it. See the [tools reference](./TOOLS_REFERENCE.md) for every tool and its parameters.

| Ask | Tool |
|-----|------|
| "What is the BTCUSDT price?" | `BinanceTickerPrice` |
| "Show the BTCUSDT order book, 20 levels" | `BinanceDepth` |
| "Get 4-hour candles for SOLUSDT" | `BinanceKlines` |
| "Show my account balances" | `BinanceGetAccount` |
| "Show my recent BTCUSDT trades" | `BinanceMyTrades` |
| "Buy 0.01 BTC at market" | `BinanceNewOrder` |
| "Cancel all my open BTCUSDT orders" | `BinanceDeleteOpenOrders` |
| "Which Simple Earn flexible products pay on USDT?" | `BinanceSimpleEarnFlexibleProductList` |
| "Subscribe 500 USDT to flexible savings" | `BinanceSubscribeFlexibleProduct` |
| "Stake 1 ETH" | `BinanceSubscribeEthStaking` |
| "Get my BTC deposit address" | `BinanceWalletDepositAddress` |
| "Convert my dust to BNB" | `BinanceWalletDustTransfer` |

Order and transfer tools act on the real account behind your key. Read the [security guide](./SECURITY.md) before enabling trading permissions.

## Not available yet

USD-M and COIN-M futures, cross and isolated margin, options, Auto-Invest and Crypto Loans are not registered, because the Binance SDK packages their code was written against do not exist or no longer match the API. See [REMOVED_TOOLS.md](https://github.com/nirholas/Binance-MCP/blob/main/REMOVED_TOOLS.md).

## Troubleshooting

- **"Service unavailable from a restricted location":** Binance.com blocks your IP region. Run the server from a supported location.
- **Invalid API key or signature errors:** check that both `BINANCE_API_KEY` and `BINANCE_API_SECRET` reach the server process, and that the key's IP restriction includes your machine.
- **Insufficient balance:** move funds to the right wallet first. `BinanceWalletUserUniversalTransfer` moves funds between wallets.
- **Rate limit exceeded:** wait and retry with fewer calls. Binance enforces the limits.
