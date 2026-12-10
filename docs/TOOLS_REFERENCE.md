# Binance MCP tools reference

All 195 tools the server registers, grouped by module. This file is generated from the source by `npm run docs:tools`; do not edit it by hand.

A trailing `?` marks an optional parameter. Tools that place, cancel or move funds are real: they act on the account behind your API key.

| Module | Tools |
|--------|------:|
| [Wallet](#wallet) | 40 |
| [Spot](#spot) | 29 |
| [Staking](#staking) | 22 |
| [Sub-Account](#sub-account) | 21 |
| [Portfolio Margin](#portfolio-margin) | 14 |
| [Mining](#mining) | 13 |
| [Algo Trading](#algo-trading) | 11 |
| [Convert](#convert) | 9 |
| [VIP Loan](#vip-loan) | 9 |
| [Gift Card](#gift-card) | 7 |
| [Dual Investment](#dual-investment) | 5 |
| [Simple Earn](#simple-earn) | 4 |
| [NFT](#nft) | 4 |
| [Copy Trading](#copy-trading) | 2 |
| [Fiat](#fiat) | 2 |
| [C2C/P2P](#c2c-p2p) | 1 |
| [Pay](#pay) | 1 |
| [Rebate](#rebate) | 1 |

Total: 195 tools.

## Wallet

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceWalletAccountApiTradingStatus` | `recvWindow?` | Get account API trading status. |
| `BinanceWalletAccountInfo` | `recvWindow?` | Get Binance Wallet account information. |
| `BinanceWalletAccountStatus` | `recvWindow?` | Get Binance Wallet account status. |
| `BinanceWalletAllCoinsInformation` | `recvWindow?` | Get information for all coins. |
| `BinanceWalletAssetDetail` | `asset?`, `recvWindow?` | Get asset details. |
| `BinanceWalletAssetDividendRecord` | `asset?`, `startTime?`, `endTime?`, `limit?`, `recvWindow?` | Get asset dividend record. |
| `BinanceWalletBrokerWithdraw` | `subAccountId`, `address`, `coin`, `amount`, `withdrawOrderId`, `questionnaire`, `originatorPii`, `signature`, `network?`, `addressTag?`, `name?`, `recvWindow?` | Initiate broker withdrawal with travel rule compliance. |
| `BinanceWalletDailyAccountSnapshot` | `type`, `startTime?`, `endTime?`, `limit?`, `recvWindow?` | Get daily account snapshot. |
| `BinanceWalletDepositAddress` | `coin`, `network?`, `recvWindow?` | Get deposit address for a specific coin. |
| `BinanceWalletDepositHistory` | `coin?`, `status?`, `startTime?`, `endTime?`, `offset?`, `limit?`, `recvWindow?` | Get deposit history. |
| `BinanceWalletDepositHistoryTravelRule` | `coin?`, `status?`, `startTime?`, `endTime?`, `offset?`, `limit?`, `recvWindow?` | Get deposit history for travel rule. |
| `BinanceWalletDisableFastWithdrawSwitch` | `recvWindow?` | Disable fast withdraw switch. |
| `BinanceWalletDustlog` | `startTime?`, `endTime?`, `recvWindow?` | Get dust log (history of dust transfers). |
| `BinanceWalletDustTransfer` | `asset`, `recvWindow?` | Convert dust assets to BNB. |
| `BinanceWalletEnableFastWithdrawSwitch` | `recvWindow?` | Enable fast withdraw switch. |
| `BinanceWalletFetchDepositAddressListWithNetwork` | `coin`, `network?`, `recvWindow?` | Fetch deposit address with network. |
| `BinanceWalletFetchWithdrawAddressList` | none | Fetch withdraw address list. |
| `BinanceWalletFundingWallet` | `asset?`, `needBtcValuation?`, `recvWindow?` | Get funding wallet balance. |
| `BinanceWalletGetApiKeyPermission` | `recvWindow?` | Get API key permission. |
| `BinanceWalletGetAssetsThatCanBeConvertedIntoBnb` | `recvWindow?` | Get assets that can be converted to BNB. |
| `BinanceWalletGetCloudMiningPaymentAndRefundHistory` | `startTime`, `endTime`, `page?`, `pageSize?`, `recvWindow?` | Get cloud mining payment and refund history. |
| `BinanceWalletGetOpenSymbolList` | none | Get open symbol list. |
| `BinanceWalletGetSymbolsDelistScheduleForSpot` | none | Get delist schedule for spot symbols. |
| `BinanceWalletOnboardedVaspList` | none | Get list of onboarded VASPs (Virtual Asset Service Providers). |
| `BinanceWalletOneClickArrivalDepositApply` | `subAccountId?`, `recvWindow?` | Apply for one-click arrival deposit. |
| `BinanceWalletQueryUserDelegationHistory` | `email`, `startTime`, `endTime`, `page?`, `limit?`, `recvWindow?` | Query user delegation history. |
| `BinanceWalletQueryUserUniversalTransferHistory` | `type`, `startTime?`, `endTime?`, `current?`, `size?`, `fromSymbol?`, `toSymbol?`, `recvWindow?` | Query universal transfer history. |
| `BinanceWalletQueryUserWalletBalance` | `recvWindow?` | Query user wallet balance. |
| `BinanceWalletSubmitDepositQuestionnaire` | `subAccountId`, `depositId`, `questionnaire`, `beneficiaryPii`, `signature`, `recvWindow?` | Submit deposit questionnaire for broker deposit. |
| `BinanceWalletSubmitDepositQuestionnaireTravelRule` | `tranId`, `questionnaire`, `recvWindow?` | Submit deposit questionnaire for travel rule. |
| `BinanceWalletSystemStatus` | none | Get Binance Wallet system status. |
| `BinanceWalletToggleBnbBurnOnSpotTradeAndMarginInterest` | `spotBNBBurn?`, `interestBNBBurn?`, `recvWindow?` | Toggle BNB burn on spot trade and margin interest. |
| `BinanceWalletTradeFee` | `symbol?`, `recvWindow?` | Get trade fee. |
| `BinanceWalletUserAsset` | `recvWindow?`, `needBtcValuation?` | Get user assets. |
| `BinanceWalletUserUniversalTransfer` | `type`, `asset`, `amount`, `fromSymbol?`, `toSymbol?`, `recvWindow?` | Make universal transfer between different accounts. |
| `BinanceWalletWithdraw` | `coin`, `address`, `amount`, `withdrawOrderId?`, `network?`, `addressTag?`, `name?`, `walletType?`, `transactionFeeFlag?`, `recvWindow?` | Submit a withdraw request. |
| `BinanceWalletWithdrawHistory` | `coin?`, `withdrawOrderId?`, `status?`, `startTime?`, `endTime?`, `offset?`, `limit?`, `recvWindow?` | Get withdraw history. |
| `BinanceWalletWithdrawHistoryV1` | `coin?`, `status?`, `startTime?`, `endTime?`, `offset?`, `limit?`, `recvWindow?` | Get withdraw history (v1). |
| `BinanceWalletWithdrawHistoryV2` | `coin?`, `status?`, `startTime?`, `endTime?`, `offset?`, `limit?`, `recvWindow?` | Get withdraw history (v2). |
| `BinanceWalletWithdrawTravelRule` | `coin`, `address`, `amount`, `withdrawOrderId?`, `network?`, `addressTag?`, `name?`, `questionnaire`, `recvWindow?` | Withdraw with travel rule compliance. |

## Spot

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceAccountCommission` | `symbol`, `recvWindow?` | Get account commission rates for a specific symbol. |
| `BinanceAggTrades` | `symbol`, `fromId?`, `startTime?`, `endTime?`, `limit?` | Get compressed, aggregate trades for a specific trading pair. |
| `BinanceAllOrders` | `symbol`, `orderId?`, `startTime?`, `endTime?`, `limit?` | Get all account orders for a specific symbol; active, canceled, or filled. |
| `BinanceAvgPrice` | `symbol` | Get current average price for a trading pair. |
| `BinanceDeleteOpenOrders` | `symbol` | Cancel all open orders on Binance for a specific symbol. |
| `BinanceDeleteOrder` | `symbol`, `orderId?`, `origClientOrderId?` | Cancel an active order on Binance for a specific trading pair. |
| `BinanceDepth` | `symbol`, `limit?` | Get order book depth data for a specific trading pair. |
| `BinanceExchangeInfo` | `symbol?`, `symbols?`, `permissions?` | Get exchange information including rate limits, symbol configs, etc. |
| `BinanceGetAccount` | `recvWindow?` | Get current account information. |
| `BinanceGetOpenOrders` | `symbol?` | Get all open orders on Binance for a specific symbol or all symbols. |
| `BinanceGetOrder` | `symbol`, `orderId?`, `origClientOrderId?` | Check an order's status on Binance for a specific trading pair. |
| `BinanceGetTrades` | `symbol`, `limit?` | Get recent trades for a specific trading pair. |
| `BinanceHistoricalTrades` | `symbol`, `limit?`, `fromId?` | Get older historical trades for a specific trading pair. |
| `BinanceKlines` | `symbol`, `interval`, `startTime?`, `endTime?`, `limit?` | Get candlestick data (klines) for a specific trading pair and interval. |
| `BinanceMyAllocations` | `symbol`, `allocationId?`, `orderId?`, `fromAllocationId?`, `limit?`, `recvWindow?` | Get SOR allocations for Self-Trade Prevention. |
| `BinanceMyPreventedMatches` | `symbol`, `preventedMatchId?`, `orderId?`, `fromPreventedMatchId?`, `limit?`, `recvWindow?` | Get prevented matches for Self-Trade Prevention. |
| `BinanceMyTrades` | `symbol`, `orderId?`, `startTime?`, `endTime?`, `fromId?`, `limit?`, `recvWindow?` | Get trades for a specific account and symbol. |
| `BinanceNewOrder` | `symbol`, `side`, `type`, `timeInForce?`, `quantity`, `quoteOrderQty?`, `price?`, `newClientOrderId?`, `stopPrice?`, `icebergQty?`, `newOrderRespType?` | Create a new order on Binance for a specific trading pair. |
| `BinanceOpenOrderList` | `symbol?` | Query open OCO orders for a specific account or symbol. |
| `BinanceOrderOco` | `symbol`, `side`, `quantity`, `price`, `stopPrice`, `stopLimitPrice?`, `stopLimitTimeInForce?`, `newClientOrderId?`, `stopClientOrderId?`, `limitIcebergQty?`, `stopIcebergQty?` | Send a new OCO (One-Cancels-the-Other) order on Binance. |
| `BinancePing` | none | Test connectivity to the Binance API. |
| `BinanceRateLimitOrder` | `recvWindow?` | Get current order count usage for each rate limit. |
| `BinanceTicker` | `symbol?`, `windowSize?` | Get 24-hour rolling window price change statistics for a symbol or all symbols. |
| `BinanceTicker24hr` | `symbol?` | Get 24-hour price change statistics for a symbol or all symbols. |
| `BinanceTickerBookTicker` | `symbol?` | Get best price/quantity on the order book for a symbol or all symbols. |
| `BinanceTickerPrice` | `symbol?` | Get latest price for a symbol or all symbols. |
| `BinanceTickerTradingDay` | `symbol?` | Get statistics for the current trading day for a symbol or all symbols. |
| `BinanceTime` | none | Get the current server time from Binance API. |
| `BinanceUiKlines` | `symbol`, `interval`, `startTime?`, `endTime?`, `limit?` | Get UI-optimized candlestick data for a specific trading pair and interval. |

## Staking

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceClaimBoostRewards` | `recvWindow?` | Claim Boost Rewards API allows users to claim their Boost APR airdrop rewards for staking. |
| `BinanceEthStakingAccount` | `recvWindow?` | ETH Staking Account API allows users to retrieve their current ETH staking holdings and 30-day profit details, including amounts from WBETH and BETH |
| `BinanceGetBnsolRewardsHistory` | `type?`, `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get Boost Rewards History API allows users to retrieve their historical boost rewards data for staking, including the amount of rewards, token type (e.g., SOL), and status of the rewards (e.g., CLAIM, DISTRIBUTE). |
| `BinanceGetBoostRewardsHistory` | `type?`, `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get Boost Rewards History API allows users to retrieve their boost rewards history for staking activities. This includes the amount of rewards received, the token type (e.g., SOL), and the status of the rewards (e.g., CLAIM or DISTRIBUTE). |
| `BinanceGetCurrentEthStakingQuota` | `recvWindow?` | Get Current ETH Staking Quota API allows users to retrieve their available ETH staking and redemption quotas, reflecting personal and daily limits. |
| `BinanceGetEthRedemptionHistory` | `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get ETH Redemption History API allows users to retrieve their historical ETH staking redemption records, including details like asset type, amount, status, and time of redemption. |
| `BinanceGetSolRedemptionHistory` | `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get SOL Redemption History API allows users to retrieve their SOL redemption history, detailing the amount of BNSOL redeemed for SOL and the exchange rate. |
| `BinanceGetSolStakingHistory` | `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get SOL Staking History API allows users to retrieve their SOL staking history, including details about the amount of SOL staked, the equivalent BNSOL amount distributed, the exchange rate, and the status of each staking. |
| `BinanceGetUnclaimedRewards` | `recvWindow?` | Get Unclaimed Rewards API allows users to retrieve information about unclaimed rewards from their SOL staking activities. |
| `BinanceGetWbethRateHistory` | `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get WBETH Rate History API allows users to retrieve historical WBETH exchange rates and BETH annual percentage rates (APR) within a specified time range. |
| `BinanceGetWbethRewardsHistory` | `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get WBETH Rewards History API allows users to retrieve historical reward data earned from WBETH holdings, including estimated rewards in ETH, holding amounts, and APR details. |
| `BinanceGetWbethUnwrapHistory` | `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get WBETH Unwrap History API allows users to retrieve historical records of WBETH unwrap operations, including asset conversion details, exchange rates, and transaction status. |
| `BinanceGetWbethWrapHistory` | `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get WBETH Wrap History API allows users to retrieve historical records of WBETH wrap operations, including asset conversion details, exchange rates, and transaction status. |
| `BinanceRedeemEth` | `amount`, `asset?`, `recvWindow?` | Redeem ETH API allows users to redeem WBETH or BETH for ETH, providing the amount, conversion ratio, and arrival time details. |
| `BinanceSubscribeEthStaking` | `amount`, `recvWindow?` | Subscribe ETH Staking API allows users to stake ETH and receive WBETH, providing the staked amount and the conversion ratio for ETH to WBETH. |
| `BinanceSubscribeSolStaking` | `amount`, `recvWindow?` | Subscribe SOL Staking API allows users to stake SOL and receive BNSOL in return. This endpoint requires specifying the amount of SOL to stake, and the response includes the equivalent BNSOL amount and exchange rate for SOL to BNSOL. |
| `BinanceWrapBeth` | `amount`, `recvWindow?` | Wrap BETH API allows users to convert BETH into WBETH, providing the wrapped WBETH amount and the exchange rate from BETH to WBETH. |
| `getSolStakingQuotaDetails` | `recvWindow?` | Get SOL Staking Quota API allows users to retrieve their current SOL staking quota, including information such as the remaining staking and redemption limits, minimum staking and redeem amounts, commission fees, and the status of staking and redemption availability. |
| `registerBinanceGetBnsolRateHistory` | `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get BNSOL Rate History API allows users to retrieve the historical data of the BNSOL staking rate, including APR and exchange rates for SOL to BNSOL. |
| `registerBinanceGetEthStakingHistory` | `startTime?`, `endTime?`, `current?`, `size?`, `recvWindow?` | Get ETH Staking History API allows users to retrieve their historical ETH staking records, including details like asset type, amount, status, and time of staking |
| `registerBinanceRedeemSol` | `amount`, `recvWindow?` | Redeem SOL API allows users to redeem BNSOL and receive SOL in exchange. It enables the conversion of BNSOL tokens into SOL based on the specified amount |
| `registerBinanceSolStakingAccount` | `recvWindow?` | SOL Staking Account API allows users to view their SOL staking account details, including their current BNSOL holdings, equivalent SOL balance, and the profit in SOL over the past 30 days. |

## Sub-Account

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceSubAccountCreateApiKey` | `subAccountId`, `canTrade`, `marginTrade?`, `futuresTrade?`, `recvWindow?` | Create API key for a sub-account. |
| `BinanceSubAccountCreateVirtual` | `subAccountString`, `recvWindow?` | Create a virtual sub-account under the master account. Requires master account API key. |
| `BinanceSubAccountDeleteApiKey` | `subAccountId`, `subAccountApiKey`, `recvWindow?` | Delete API key for a sub-account. |
| `BinanceSubAccountEnableFutures` | `email`, `recvWindow?` | Enable futures trading for a sub-account. |
| `BinanceSubAccountEnableMargin` | `email`, `recvWindow?` | Enable margin trading for a sub-account. |
| `BinanceSubAccountGetApiKeyIpRestriction` | `subAccountId`, `subAccountApiKey`, `recvWindow?` | Get IP restriction for a sub-account API key. |
| `BinanceSubAccountGetAssets` | `email`, `recvWindow?` | Query sub-account assets (balances). |
| `BinanceSubAccountGetDepositAddress` | `email`, `coin`, `network?`, `recvWindow?` | Get sub-account deposit address for a specific coin. |
| `BinanceSubAccountGetDepositHistory` | `email`, `coin?`, `status?`, `startTime?`, `endTime?`, `limit?`, `offset?`, `recvWindow?` | Query sub-account deposit history. |
| `BinanceSubAccountGetFuturesPositionRisk` | `email`, `futuresType?`, `recvWindow?` | Query sub-account futures position risk. |
| `BinanceSubAccountGetFuturesSummary` | `email?`, `recvWindow?` | Query sub-account futures account summary. |
| `BinanceSubAccountGetList` | `email?`, `isFreeze?`, `page?`, `limit?`, `recvWindow?` | Query the list of sub-accounts under the master account. |
| `BinanceSubAccountGetMarginSummary` | `email?`, `recvWindow?` | Query sub-account margin account summary. |
| `BinanceSubAccountGetSpotSummary` | `email?`, `page?`, `size?`, `recvWindow?` | Query sub-account spot assets summary for master account. |
| `BinanceSubAccountGetStatus` | `email?`, `recvWindow?` | Get sub-account status including enable/disable status for margin and futures. |
| `BinanceSubAccountGetTransferHistory` | `asset?`, `type?`, `startTime?`, `endTime?`, `limit?`, `recvWindow?` | Query sub-account transfer history. |
| `BinanceSubAccountGetUniversalTransferHistory` | `fromEmail?`, `toEmail?`, `startTime?`, `endTime?`, `page?`, `limit?`, `recvWindow?` | Query universal transfer history for sub-accounts. |
| `BinanceSubAccountTransferToMaster` | `asset`, `amount`, `recvWindow?` | Transfer assets from sub-account to master account (SPOT). Must be called from sub-account API key. |
| `BinanceSubAccountTransferToSub` | `toEmail`, `asset`, `amount`, `recvWindow?` | Transfer assets from master account to sub-account (SPOT). |
| `BinanceSubAccountUniversalTransfer` | `fromEmail?`, `toEmail?`, `fromAccountType`, `toAccountType`, `asset`, `amount`, `symbol?`, `recvWindow?` | Universal transfer between sub-accounts or between master and sub-accounts. |
| `BinanceSubAccountUpdateIpRestriction` | `subAccountId`, `subAccountApiKey`, `status`, `ipAddress?`, `recvWindow?` | Update IP restriction for a sub-account API key. |

## Portfolio Margin

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinancePortfolioMarginBnbTransfer` | `amount`, `transferSide`, `recvWindow?` | Transfer BNB in/out of portfolio margin account. |
| `BinancePortfolioMarginChangeAutoRepayFutures` | `autoRepay`, `recvWindow?` | Change the auto-repay-futures status for portfolio margin account. |
| `BinancePortfolioMarginFundAutoCollection` | `recvWindow?` | Enable or configure fund auto-collection for portfolio margin account. |
| `BinancePortfolioMarginFundCollection` | `asset`, `recvWindow?` | Trigger fund collection by asset for portfolio margin account. |
| `BinancePortfolioMarginGetAccount` | `recvWindow?` | Get portfolio margin account information including account status, balances, and positions. |
| `BinancePortfolioMarginGetAccountBalance` | `asset?`, `recvWindow?` | Query portfolio margin account balance. |
| `BinancePortfolioMarginGetAssetIndexPrice` | `asset?`, `recvWindow?` | Query portfolio margin asset index price. |
| `BinancePortfolioMarginGetAssetLeverage` | `recvWindow?` | Query portfolio margin asset leverage information. |
| `BinancePortfolioMarginGetAutoRepayFuturesStatus` | `recvWindow?` | Get the current auto-repay-futures status for portfolio margin account. |
| `BinancePortfolioMarginGetBankruptcyLoanAmount` | `recvWindow?` | Query portfolio margin bankruptcy loan amount. |
| `BinancePortfolioMarginGetCollateralRate` | `recvWindow?` | Query portfolio margin collateral rate for assets. |
| `BinancePortfolioMarginGetInterestHistory` | `asset?`, `startTime?`, `endTime?`, `size?`, `recvWindow?` | Query portfolio margin interest history. |
| `BinancePortfolioMarginRepayBankruptcyLoan` | `recvWindow?` | Repay portfolio margin bankruptcy loan. |
| `BinancePortfolioMarginRepayFuturesNegativeBalance` | `recvWindow?` | Repay futures negative balance for portfolio margin account. |

## Mining

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceAccountList` | `algo`, `userName`, `recvWindow?` | Retrieve hashrate statistics for a mining account. It returns both hourly (H_hashrate) and daily (D_hashrate) data, including timestamps, hashrate values, and rejection rates. |
| `BinanceAcquiringAlgorithm` | none | Retrieve a list of available mining algorithms, including their name, ID, sequence, and unit. |
| `BinanceAcquiringCoinName` | none | Fetch supported mining coins with details like coin name, ID, algorithm name, and associated algorithm ID. |
| `BinanceCancelHashRateResaleConfiguration` | `configId`, `userName`, `recvWindow?` | Cancel an existing hashrate resale configuration using the mining ID and account details. |
| `BinanceEarningsList` | `algo`, `userName`, `coin?`, `startDate?`, `endDate?`, `pageIndex?`, `pageSize?`, `recvWindow?` | Retrieves list of earnings related to mining activities, including transferred hashrate, daily hashrate, profit amount, and the status of the payment (unpaid, paying, or paid). |
| `BinanceExtraBonusList` | `algo`, `userName`, `coin?`, `startDate?`, `endDate?`, `pageIndex?`, `pageSize?`, `recvWindow?` | Retrieves extra bonuses related to mining activities, including merged mining, activity bonuses, rebates, smart pool bonuses, income transfers, and pool savings. |
| `BinanceHashRateResaleDetail` | `configId`, `pageIndex?`, `pageSize?`, `recvWindow?` | Retrieves details of hashrate resale transactions, including the transferring and receiving subaccounts, algorithm, hash rate, transfer date, and associated income. |
| `BinanceHashRateResaleList` | `pageIndex?`, `pageSize?`, `recvWindow?` | Returns the list of hashRate resale configurations including transfer details such as algorithm, hashrate amount, sender and receiver pool usernames, start and end dates, and status of the transfer. |
| `BinanceHashRateResaleRequest` | `userName`, `algo`, `endDate`, `startDate`, `toPoolUser`, `hashRate`, `recvWindow?` | Retrieve a request for setting up a hashrate resale, specifying the mining account, algorithm, start and end times, target mining account for resale, and the amount of hashrate to transfer |
| `BinanceMiningAccountEarning` | `algo`, `startDate?`, `endDate?`, `pageIndex?`, `pageSize?`, `recvWindow?` | Retrieves the earnings associated with a mining account, including the type of earnings (e.g., rebate, referral, refund), sub-account ID, the mining account name, and the amount earned. It also supports pagination for large data sets. |
| `BinanceRequestForDetailMinerList` | `algo`, `userName`, `workerName`, `recvWindow?` | Retrieves detailed hashrate data for a specific miner, including both hourly (H_hashrate) and daily (D_hashrate) metrics such as time, hashrate, and rejection rate. |
| `BinanceRequestForMinerList` | `algo`, `userName`, `pageIndex?`, `sort?`, `sortColumn?`, `workerStatus?`, `recvWindow?` | Retrieves a list of miners (workers) associated with a mining account, including details such as miner name, status, real-time hashrate, 24H hashrate, rejection rate, and last submission time. |
| `BinanceStatisticList` | `algo`, `userName`, `recvWindow?` | Retrieve mining statistics for a specific account, including hash rates for the past 15 minutes and 24 hours, the number of valid and invalid mining units, and the estimated profit for today and yesterday in various cryptocurrencies. |

## Algo Trading

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceFutureCancelAlgoOrder` | `algoId`, `recvWindow?` | The Cancel Algo Order API allows users to cancel an active algorithmic order on USDⓈ-M Contracts in Binance Futures. |
| `BinanceFutureCurrentAlgoOpenOrders` | `recvWindow?` | The Query Current Algo Open Orders API retrieves a list of currently active algorithmic orders for USDⓈ-M Contracts in Binance Futures. |
| `BinanceFutureHistoricalAlgoOrder` | `symbol?`, `side?`, `startTime?`, `endTime?`, `page?`, `pageSize?`, `recvWindow?` | The Query Historical Algo Orders API retrieves a list of past algorithmic orders for USDⓈ-M Contracts in Binance Futures. |
| `BinanceFutureSubOrders` | `algoId`, `page?`, `pageSize?`, `recvWindow?` | The Sub Orders API retrieves sub-orders associated with a specified algoId for USDⓈ-M Contracts in Binance Futures. |
| `BinanceSpotCancelOpenTWAPOrder` | `algoId`, `recvWindow?` | The Cancel Algo Order API allows users to cancel an open TWAP algorithmic order for spot trading on Binance. |
| `BinanceSpotCurrentAlgoOpenOrders` | `recvWindow?` | This API retrieves all open SPOT TWAP (Time-Weighted Average Price) orders on Binance. |
| `BinanceSpotHistoricalAlgoOrders` | `symbol?`, `side?`, `startTime?`, `endTime?`, `page?`, `pageSize?`, `recvWindow?` | This API retrieves all historical SPOT TWAP (Time-Weighted Average Price) orders from Binance. |
| `BinanceSpotSubOrders` | `algoId`, `page?`, `pageSize?`, `recvWindow?` | The Query Sub Orders API retrieves details of sub-orders associated with a specific algorithmic (Algo) order for spot trading on Binance. |
| `BinanceSpotTimeWeightedAveragePriceNewOrder` | `symbol`, `side`, `quantity`, `duration`, `clientAlgoId?`, `limitPrice?` | The TWAP (Time-Weighted Average Price) New Order API allows users to place TWAP algorithmic orders for USDⓈ-M Futures on Binance. |
| `BinanceTimeWeightedAveragePriceNewOrder` | `symbol`, `side`, `positionSide?`, `quantity`, `duration`, `clientAlgoId?`, `reduceOnly?`, `limitPrice?`, `recvWindow?` | The Time-Weighted Average Price (TWAP) New Order API allows users to place a TWAP order on USDⓈ-M Contracts in Binance Futures. TWAP orders execute gradually over a specified duration to achieve a better average execution price while minimizing market impact. |
| `BinanceVolumeParticipationNewTrade` | `symbol`, `side`, `positionSide?`, `quantity`, `urgency`, `clientAlgoId?`, `reduceOnly?`, `limitPrice?`, `recvWindow` | The Volume Participation (VP) New Order API allows users to place a VP order on USDⓈ-M Contracts in Binance Futures. |

## Convert

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceConvertAcceptQuote` | `quoteId`, `recvWindow?` | The API confirms and executes a token conversion using a previously received quote ID. |
| `BinanceConvertCancelLimitOrder` | `orderId`, `recvWindow?` | Cancels a previously placed limit order using the orderId and returns the cancellation status along with the orderId. |
| `BinanceConvertGetListAllConvertPairs` | `fromAsset?`, `toAsset?` | Query available conversion pairs (like BTC to USDT), and shows the minimum and maximum allowed amounts for both the source and destination tokens. |
| `BinanceConvertOrderStatus` | `orderId?`, `quoteId?` | The API checks the status of a token conversion order using either the orderId or quoteId, and returns details like conversion status, assets involved, amounts, exchange rate, and order creation time. |
| `BinanceConvertPlaceLimitOrder` | `baseAsset`, `quoteAsset`, `limitPrice`, `baseAmount?`, `quoteAmount?`, `side`, `walletType?`, `expiredType`, `recvWindow?` | Places a limit order to convert between two tokens at a specified price, using either base or quote amount, with options for wallet type and order expiry. |
| `BinanceConvertQueryLimitOpenOrders` | `recvWindow?` | Retrieves all your open limit orders for token conversions, showing details like assets, amounts, exchange rate, order status, and expiration time. |
| `BinanceConvertQueryOrderQuantityPrecisionPerAsset` | `recvWindow?` | Retrieve decimal precision (fraction) information for each supported asset in the Convert feature. |
| `BinanceConvertSendQuoteRequest` | `fromAsset`, `toAsset`, `fromAmount?`, `toAmount?`, `walletType?`, `validTime?`, `recvWindow?` | Get a real-time quote to convert one token to another, including rate and amount, if you have enough funds. |
| `BinanceGetConvertTradeHistory` | `startTime`, `endTime`, `limit?`, `recvWindow?` | The API retrieves your token conversion trade history within a specified time range, with support for pagination using the limit parameter (up to 1000 records). |

## VIP Loan

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceCheckVIPLoanCollateralAccount` | `orderId?`, `collateralAccountId?`, `recvWindow?` | Allow users to check their collateral accounts and the coins held as collateral. If the logged-in account is a loan account, it will return all associated collateral accounts. If it's a collateral account, it returns details of the current account only. |
| `BinanceGetBorrowInterestRate` | `loanCoin`, `recvWindow?` | Retrieves the interest rates for borrowing assets. It provides both daily and yearly interest rates for multiple assets (e.g., BUSD, BTC). You can specify the assets by using a comma-separated list. |
| `BinanceGetCollateralAssetData` | `collateralCoin?`, `recvWindow?` | Retrieves information about collateral assets, including collateral ratios and range values for different tiers of collateral. The ratios are used to determine the collateral requirement for various levels of borrowing. |
| `BinanceGetLoanableAssetsData` | `loanCoin?`, `vipLevel?`, `recvWindow?` | Retrieves interest rates and borrowing limits for loanable assets. The borrow limit is expressed in USD. You can request information for specific assets or leave it empty to query all available assets. |
| `BinanceGetVIPLoanOngoingOrders` | `orderId?`, `collateralAccountId?`, `loanCoin?`, `collateralCoin?`, `current?`, `limit?`, `recvWindow?` | Allows VIP users to retrieve a list of their current active loan orders. Users can filter results by loan coin, collateral coin, order ID, or collateral account ID. |
| `BinanceQueryApplicationStatus` | `current?`, `limit?`, `recvWindow?` | Allows VIP users to check the status of their loan applications. It returns a list of loan requests with details such as loan coin, amount, term, collateral details, and current application status |
| `BinanceVipLoanBorrow` | `loanAccountId`, `loanCoin`, `loanAmount`, `collateralAccountId`, `collateralCoin`, `isFlexibleRate`, `loanTerm?`, `recvWindow?` | Allow users (master account only) to apply for a loan by pledging collateral. Users specify the coin they want to borrow, the amount, and the collateral details. |
| `BinanceVipLoanRenew` | `orderId`, `loanTerm`, `recvWindow?` | Allow VIP users to renew an existing VIP loan for a specified term, either 30 or 60 days. |
| `BinanceVipLoanRepay` | `orderId`, `amount`, `recvWindow?` | Allow VIP users to repay a specified amount of their active loan, partially or fully. It updates the remaining principal and interest, and provides the repayment status. |

## Gift Card

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceGiftCardBuyCode` | `baseToken`, `faceToken`, `baseTokenAmount`, `recvWindow?` | Buy a Binance Gift Card code using another token as payment. The base token is used to purchase a gift card of the face token. |
| `BinanceGiftCardCreateCode` | `token`, `amount`, `recvWindow?` | Create a Binance Gift Card code. This allows you to generate a gift card with a specified token and amount. |
| `BinanceGiftCardCreateDualTokenCode` | `baseToken`, `faceToken`, `baseTokenAmount`, `discount?`, `recvWindow?` | Create a dual-token Binance Gift Card. This creates a gift card where the base token is exchanged to the face token for redemption. |
| `BinanceGiftCardGetTokenLimit` | `baseToken`, `recvWindow?` | Fetch the token limits for buying gift cards, including minimum and maximum amounts. |
| `BinanceGiftCardRedeemCode` | `code`, `externalUid?`, `recvWindow?` | Redeem a Binance Gift Card code. The tokens will be credited to your account. |
| `BinanceGiftCardRsaPublicKey` | `recvWindow?` | Fetch the RSA public key for encrypting gift card codes. |
| `BinanceGiftCardVerify` | `referenceNo`, `recvWindow?` | Verify a Binance Gift Card code to check its validity and status without redeeming it. |

## Dual Investment

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceCheckDualInvestmentAccounts` | `recvWindow?` | Retrieve Dual Investment account balances, including total value in BTC and USDT equivalents. |
| `BinanceGetDualInvestmentPositions` | `status?`, `pageSize?`, `pageIndex?`, `recvWindow?` | Fetch Dual Investment positions in batch, including status, subscription details, APR, and settlement info. Filter by status or paginate results. |
| `BinanceGetDualInvestmentProductList` | `optionType`, `exercisedCoin`, `investCoin`, `pageSize?`, `pageIndex?`, `recvWindow?` | Retrieve available Dual Investment products (CALL or PUT options), specifying invest and exercised coins, to view details like APR, strike price, duration, and purchase availability. |
| `BinanceSubscribeDualInvestmentProducts` | `id`, `orderId`, `depositAmount`, `autoCompoundPlan`, `recvWindow?` | Subscribe to Dual Investment products by providing product ID, order ID, deposit amount, and auto compound plan to initiate investment with specified terms. |
| `registerBinanceChangeAutoCompoundStatus` | `positionId`, `autoCompoundPlan?`, `recvWindow?` | Change the Auto-Compound plan for a Dual Investment position to NONE, STANDARD, or ADVANCED using the position ID. |

## Simple Earn

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceGetFlexibleProductPosition` | `asset?`, `productId?`, `current?`, `size?`, `recvWindow?` | Fetch your current holdings in Simple Earn Flexible Products, including total amount, reward rates, and redeem status. |
| `BinanceRedeemFlexibleProduct` | `productId`, `redeemAll?`, `amount?`, `destAccount?`, `recvWindow?` | Allows users to redeem their funds from a Flexible Earn investment product using a programmatic HTTP POST request. |
| `BinanceSimpleEarnFlexibleProductList` | `asset?`, `current?`, `size?`, `recvWindow?` | Retrieve a list of available Simple Earn Flexible Products, including details like APR, purchase status, and subscription limits. |
| `BinanceSubscribeFlexibleProduct` | `productId`, `amount`, `autoSubscribe?`, `sourceAccount?`, `recvWindow?` | Subscribe to a Simple Earn Flexible Product by specifying the product ID and amount. Optional parameters include auto-subscribe and source account. |

## NFT

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceGetNFTAsset` | `limit?`, `page?`, `recvWindow?` | Retrieve NFT assets associated with a user's account. It returns details about the network, contract address, and token IDs for each NFT asset. |
| `BinanceGetNFTDepositHistory` | `startTime?`, `endTime?`, `limit?`, `page?`, `recvWindow?` | Retrieves NFT deposit history, including network, contract address, token ID, transaction ID (if available), and timestamps. |
| `BinanceGetNFTTransactionHistory` | `orderType`, `startTime?`, `endTime?`, `limit?`, `page?`, `recvWindow?` | Retrieves NFT transaction history, including purchase orders, sale orders, royalty income, primary market orders, and mint fees. It returns details about the NFT network, token IDs, contract addresses, transaction times, trade amounts, and the currencies used in the transactions. |
| `BinanceGetNFTWithdrawHistory` | `startTime?`, `endTime?`, `limit?`, `page?`, `recvWindow?` | Retrieves NFT withdraw history, including network, transaction ID, contract address, token ID, withdrawal fee, fee asset, and timestamps. |

## Copy Trading

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceGetFuturesLeadTraderStatus` | `recvWindow?` | Checks and returns whether the user is currently a Futures Lead Trader in Binance Copy Trading, along with the timestamp of the status check. |
| `BinanceGetFuturesLeadTradingSymbolWhitelist` | `recvWindow?` | Whitelist of trading pairs (symbols) that are allowed for Futures Lead Traders in copy trading, including base and quote assets. |

## Fiat

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceGetFiatDepositWithdrawHistory` | `transactionType`, `beginTime?`, `endTime?`, `page?`, `rows?`, `recvWindow?` | Fetches fiat deposit or withdrawal history, showing transaction details like amount, currency, method, status, and timestamps. |
| `BinanceGetFiatPaymentsHistory` | `transactionType`, `beginTime?`, `endTime?`, `page?`, `rows?`, `recvWindow?` | Retrieves fiat buy/sell payment history, including trade amount, currency, crypto received, fees, status, payment method, and timestamps. |

## C2C/P2P

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceGetC2CTradeHistory` | `startTime?`, `endTime?`, `page?`, `recvWindow?` | Allows the user to retrieve their own past C2C trades, including details such as asset type, trade direction (BUY/SELL), fiat currency used, trade status, and more. |

## Pay

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceGetPayTradeHistory` | `startTime?`, `endTime?`, `limit?`, `recvWindow?` | Retrieve Binance Pay trade history using GET to fetch transaction records such as C2C transfers, merchant payments, crypto box activity, refunds, payouts, and remittance details. |

## Rebate

| Tool | Parameters | Description |
|------|------------|-------------|
| `BinanceGetSpotRebateHistoryRecords` | `startTime?`, `endTime?`, `page?`, `recvWindow?` | Retrieve the history of spot rebate records, including commission rebates and referral kickbacks, for the past 7 days or a custom date range (within 30 days). |
