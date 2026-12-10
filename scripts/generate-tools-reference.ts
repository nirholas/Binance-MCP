// Regenerates docs/TOOLS_REFERENCE.md from the tools the server actually registers.
// Run with: npm run docs:tools
import { writeFileSync } from "node:fs"
import { join } from "node:path"

import { registerBinanceAlgoTools } from "../src/modules/algo/index.js"
import { registerBinanceC2CTradeHistoryTools } from "../src/modules/c2c/index.js"
import { registerBinanceConvertTools } from "../src/modules/convert/index.js"
import { registerBinanceCopyTradingTools } from "../src/modules/copy-trading/index.js"
import { registerBinanceDualInvestmentTools } from "../src/modules/dual-investment/index.js"
import { registerBinanceFiatDepositWithdrawHistoryTools } from "../src/modules/fiat/index.js"
import { registerGiftCard } from "../src/modules/gift-card/index.js"
import { registerBinanceMiningTools } from "../src/modules/mining/index.js"
import { registerBinanceNFTTools } from "../src/modules/nft/index.js"
import { registerBinancePayTools } from "../src/modules/pay/index.js"
import { registerPortfolioMargin } from "../src/modules/portfolio-margin/index.js"
import { registerBinanceRebateTools } from "../src/modules/rebate/index.js"
import { registerBinanceSimpleEarnTools } from "../src/modules/simple-earn/index.js"
import { registerBinanceSpotTools } from "../src/modules/spot/index.js"
import { registerBinanceStakingTools } from "../src/modules/staking/index.js"
import { registerSubAccount } from "../src/modules/sub-account/index.js"
import { registerBinanceVipLoanTools } from "../src/modules/vip-loan/index.js"
import { registerBinanceWalletTools } from "../src/modules/wallet/index.js"

type ToolRow = { name: string; description: string; params: string[] }
type Field = { isOptional?: () => boolean }

const modules: Array<[string, (server: never) => void]> = [
  ["Wallet", registerBinanceWalletTools],
  ["Spot", registerBinanceSpotTools],
  ["Staking", registerBinanceStakingTools],
  ["Sub-Account", registerSubAccount],
  ["Portfolio Margin", registerPortfolioMargin],
  ["Mining", registerBinanceMiningTools],
  ["Algo Trading", registerBinanceAlgoTools],
  ["Convert", registerBinanceConvertTools],
  ["VIP Loan", registerBinanceVipLoanTools],
  ["Gift Card", registerGiftCard],
  ["Dual Investment", registerBinanceDualInvestmentTools],
  ["Simple Earn", registerBinanceSimpleEarnTools],
  ["NFT", registerBinanceNFTTools],
  ["Copy Trading", registerBinanceCopyTradingTools],
  ["Fiat", registerBinanceFiatDepositWithdrawHistoryTools],
  ["C2C/P2P", registerBinanceC2CTradeHistoryTools],
  ["Pay", registerBinancePayTools],
  ["Rebate", registerBinanceRebateTools],
]

function describeParams(shape: unknown): string[] {
  if (!shape || typeof shape !== "object") return []
  return Object.entries(shape as Record<string, Field>).map(([key, field]) => {
    const optional = typeof field?.isOptional === "function" && field.isOptional()
    return optional ? `${key}?` : key
  })
}

function collect(register: (server: never) => void): ToolRow[] {
  const rows: ToolRow[] = []
  const recorder = new Proxy(
    {},
    {
      get: (_target, key) => {
        if (key === "tool") {
          return (name: string, ...rest: unknown[]) => {
            const description = typeof rest[0] === "string" ? rest.shift() : ""
            rows.push({ name, description: String(description), params: describeParams(rest[0]) })
          }
        }
        if (key === "registerTool") {
          return (name: string, config: { description?: string; inputSchema?: unknown }) => {
            rows.push({ name, description: config.description ?? "", params: describeParams(config.inputSchema) })
          }
        }
        return () => undefined
      },
    },
  )
  register(recorder as never)
  return rows
}

const clean = (text: string) => text.replace(/\s+/g, " ").replace(/\|/g, "\\|").replace(/[\u2013\u2014]/g, "-").trim()

const sections = modules.map(([title, register]) => ({ title, rows: collect(register).sort((a, b) => a.name.localeCompare(b.name)) }))
const total = sections.reduce((sum, s) => sum + s.rows.length, 0)

const lines: string[] = [
  "# Binance MCP tools reference",
  "",
  `All ${total} tools the server registers, grouped by module. This file is generated from the source by \`npm run docs:tools\`; do not edit it by hand.`,
  "",
  "A trailing `?` marks an optional parameter. Tools that place, cancel or move funds are real: they act on the account behind your API key.",
  "",
  "| Module | Tools |",
  "|--------|------:|",
  ...sections.map((s) => `| [${s.title}](#${s.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}) | ${s.rows.length} |`),
  "",
  `Total: ${total} tools.`,
  "",
]

for (const { title, rows } of sections) {
  lines.push(`## ${title}`, "", "| Tool | Parameters | Description |", "|------|------------|-------------|")
  for (const row of rows) {
    const params = row.params.length ? row.params.map((p) => `\`${p}\``).join(", ") : "none"
    lines.push(`| \`${row.name}\` | ${params} | ${clean(row.description) || "See the Binance API documentation."} |`)
  }
  lines.push("")
}

writeFileSync(join(import.meta.dirname, "..", "docs", "TOOLS_REFERENCE.md"), lines.join("\n"))
console.log(`wrote docs/TOOLS_REFERENCE.md with ${total} tools`)
