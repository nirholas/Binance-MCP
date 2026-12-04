#!/usr/bin/env node
import type { Server } from "node:http"

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"

import { startSSEServer } from "./server/sse.js"
import { startStdioServer } from "./server/stdio.js"
import Logger from "./utils/logger.js"

const args = process.argv.slice(2)

// Transport mode flags
const sseMode = args.includes("--sse") || args.includes("-s")
// Default to stdio mode (for Claude Desktop)

function printUsage() {
  console.log(`
Binance MCP Server

Usage: binance-mcp [options]

Options:
  --stdio, (default)  Run in stdio mode (for Claude Desktop)
  --sse, -s           Run in SSE mode (HTTP)

Environment Variables:
  PORT                Server port for SSE mode (default: 3002)
  HOST                Interface for SSE mode (default: 127.0.0.1)
  ALLOWED_ORIGINS     Comma-separated browser origins allowed CORS access in SSE mode (default: none)
  BINANCE_API_KEY     Binance API key
  BINANCE_API_SECRET  Binance API secret
  LOG_LEVEL           Logging level (DEBUG, INFO, WARN, ERROR)

Examples:
  # Claude Desktop (stdio)
  binance-mcp

  # SSE mode
  binance-mcp --sse
`)
}

async function main() {
  if (args.includes("--help")) {
    printUsage()
    process.exit(0)
  }

  let server: McpServer | Server | undefined

  if (sseMode) {
    Logger.info("Starting in SSE mode")
    server = await startSSEServer()
  } else {
    // Default: stdio mode for Claude Desktop
    server = await startStdioServer()
  }

  if (!server) {
    Logger.error("Failed to start server")
    process.exit(1)
  }

  const handleShutdown = async () => {
    if (server) {
      const running = server
      await new Promise<void>((resolve) => {
        if ("connect" in running) running.close().then(() => resolve(), () => resolve())
        else running.close(() => resolve())
      })
    }
    process.exit(0)
  }

  // Handle process termination
  process.on("SIGINT", handleShutdown)
  process.on("SIGTERM", handleShutdown)
}

main()
