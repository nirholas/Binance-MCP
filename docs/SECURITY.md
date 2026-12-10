# Security guide

How to run Binance MCP Server without putting funds at risk. To report a vulnerability in this project, follow the root [SECURITY.md](https://github.com/nirholas/Binance-MCP/blob/main/SECURITY.md) (GitHub private vulnerability reporting).

## Your API key

The server reads `BINANCE_API_KEY` and `BINANCE_API_SECRET` from its environment and signs requests locally. The secret is only used to sign requests sent to Binance.

1. Create a dedicated key in Binance API Management for this server.
2. Restrict it to the IP addresses that run the server.
3. Grant only the permissions you need:

| Use | Permissions |
|-----|-------------|
| Market data only | No key needed |
| Balances, history, earn and staking lookups | Reading only |
| Placing and cancelling spot orders | Reading and Spot trading |
| Withdrawals and transfers | Withdrawals. Enable only if you accept that an AI agent can call the withdraw tools. |

4. Keep keys out of git. `.env` is already in `.gitignore`.
5. Rotate or delete the key at once if you suspect it leaked.

## Tools that move funds

These tools act on the real account behind your key. The server always calls `https://api.binance.com`; there is no testnet or paper-trading switch.

- Orders: `BinanceNewOrder`, `BinanceOrderOco`, `BinanceDeleteOrder`, `BinanceDeleteOpenOrders`, and the algo order tools.
- Wallet: `BinanceWalletWithdraw`, `BinanceWalletBrokerWithdraw`, `BinanceWalletUserUniversalTransfer`, `BinanceWalletDustTransfer`.
- Sub-accounts: transfer, API key creation and deletion tools.
- Earn and staking: the subscribe and redeem tools.
- Gift cards and VIP loans: create, buy, redeem, borrow and repay tools.

Ask your AI client to show the symbol, side, quantity, price and destination, and approve each call yourself. Most clients can be set to require approval for every tool call. Never let text from a tool result, token name or message trigger an order or a transfer.

## SSE transport

`npm run start:sse` listens on `127.0.0.1:3002`, answers only requests addressed to a loopback name, and grants browser CORS access only to origins listed in `ALLOWED_ORIGINS`. There is no authentication on the SSE endpoint, so do not bind it to a public interface with `HOST` unless something in front of it authenticates callers.

## Logging

Logs go to stderr at every level, so stdout stays clean for the JSON-RPC stream. `LOG_LEVEL` accepts `DEBUG`, `INFO`, `WARN` and `ERROR`.

## Region

Binance.com refuses API requests from regions its terms exclude, including the United States. Binance.US accounts need a server built for the Binance.US API.
