# Using Binance MCP with OpenRouter

[OpenRouter](https://openrouter.ai) routes requests to many AI models. Binance MCP Server is a Model Context Protocol server, so it works with any OpenRouter-backed client that can load MCP servers over stdio. OpenRouter itself does not run MCP servers: the client you pick does.

## Setup

1. Create an OpenRouter API key at [openrouter.ai/settings/keys](https://openrouter.ai/settings/keys) and set it as the model provider in your client, following that client's documentation.
2. Add the Binance server to the client's MCP configuration:

```json
{
  "mcpServers": {
    "binance": {
      "command": "npx",
      "args": ["-y", "@nirholas/binance-mcp-server"],
      "env": {
        "BINANCE_API_KEY": "your-binance-api-key",
        "BINANCE_API_SECRET": "your-binance-api-secret"
      }
    }
  }
}
```

3. Ask the model something: "What is the BTCUSDT price?", "Show my Binance spot balances" or "Show the BTCUSDT order book with 20 levels".

## Tools

The server registers 195 tools. A few the model will reach for first:

| Tool | Description |
|------|-------------|
| `BinanceTickerPrice` | Latest price for a symbol |
| `BinanceDepth` | Order book depth |
| `BinanceKlines` | Candlesticks |
| `BinanceGetAccount` | Account balances |
| `BinanceGetOpenOrders` | Open orders |
| `BinanceNewOrder` | Place a spot order |
| `BinanceDeleteOrder` | Cancel an order |

See the [tools reference](./TOOLS_REFERENCE.md) for all of them.

## Getting Binance API keys

1. Log in to [Binance](https://www.binance.com).
2. Open API Management and create a key.
3. Enable only the permissions you need, and restrict the key to your IP address.

Read the [security guide](./SECURITY.md) before enabling trading or withdrawals.

## Resources

- [GitHub repository](https://github.com/nirholas/Binance-MCP)
- [Binance API documentation](https://developers.binance.com/docs/)
- [OpenRouter documentation](https://openrouter.ai/docs)
