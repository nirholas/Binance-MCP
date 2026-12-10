# Binance MCP examples

Prompts you can give an MCP client that has Binance MCP Server connected, and the tools the model calls. See the [quick start](./QUICK_START.md) to connect a client.

## Market data

```text
"What is the BTCUSDT price?"                          -> BinanceTickerPrice {"symbol": "BTCUSDT"}
"Show me the order book for BTCUSDT with 20 levels"   -> BinanceDepth {"symbol": "BTCUSDT", "limit": 20}
"Get 1-hour candles for BTCUSDT, last 24"             -> BinanceKlines {"symbol": "BTCUSDT", "interval": "1h", "limit": 24}
```

## Account

```text
"What is my current Binance account balance?"         -> BinanceGetAccount
"Show my recent BTCUSDT trades"                       -> BinanceMyTrades {"symbol": "BTCUSDT"}
"Show my open orders"                                 -> BinanceGetOpenOrders
```

## Orders (these act on your real account)

```text
"Buy 0.01 BTC at market price"                        -> BinanceNewOrder {"symbol": "BTCUSDT", "side": "BUY", "type": "MARKET", "quantity": 0.01}
"Cancel all my open BTCUSDT orders"                   -> BinanceDeleteOpenOrders {"symbol": "BTCUSDT"}
"Sell 0.5 BTC over 2 hours with a TWAP algo order"    -> BinanceSpotTimeWeightedAveragePriceNewOrder
```

## Earn and wallet

```text
"Which Simple Earn flexible products are available?"  -> BinanceSimpleEarnFlexibleProductList
"Get my BTC deposit address"                          -> BinanceWalletDepositAddress {"coin": "BTC"}
"Convert my dust to BNB"                              -> BinanceWalletDustTransfer
```

Check parameters in the [tools reference](./TOOLS_REFERENCE.md) before relying on an example, and approve every order or transfer yourself. See the [security guide](./SECURITY.md).
