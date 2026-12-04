// src/server/sse.ts
import "dotenv/config"

import type { Server } from "node:http"

import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js"
import cors from "cors"
import express, { type Express } from "express"

import Logger from "../utils/logger.js"
import { startServer } from "./base.js"

export interface SSEListenOptions {
  /** Interface to bind. Loopback by default, so the server holding the API keys is not on the network. */
  host: string
  port: number
  /** Browser origins that get a CORS grant. Empty means no cross-origin browser access. */
  allowedOrigins: string[]
}

const DEFAULT_PORT = 3002
const LOOPBACK_HOSTS = new Set(["127.0.0.1", "localhost", "::1"])
const LOOPBACK_HOSTNAMES = new Set(["127.0.0.1", "localhost", "[::1]"])

/** Read HOST, PORT and ALLOWED_ORIGINS (comma separated) from the environment. */
export function resolveListenOptions(env: NodeJS.ProcessEnv = process.env): SSEListenOptions {
  const port = Number.parseInt(env.PORT ?? "", 10)
  return {
    host: env.HOST?.trim() || "127.0.0.1",
    port: Number.isInteger(port) && port > 0 && port < 65536 ? port : DEFAULT_PORT,
    allowedOrigins: (env.ALLOWED_ORIGINS ?? "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean)
  }
}

/**
 * Build the SSE app. Every `/sse` connection gets its own MCP server and
 * transport, keyed by the session id the transport announces in its endpoint
 * event, so several clients can be connected at once and each POST reaches the
 * session that sent it.
 */
export function createSSEApp({ host, allowedOrigins }: Pick<SSEListenOptions, "host" | "allowedOrigins">): Express {
  const app = express()

  // Bound to loopback, only requests addressed to a loopback name are served.
  // This stops a DNS-rebinding page from driving the local server, which holds
  // the Binance API keys, through a hostname it controls.
  if (LOOPBACK_HOSTS.has(host)) {
    app.use((req, res, next) => {
      const hostname = (req.headers.host ?? "").replace(/:\d+$/, "").toLowerCase()
      if (LOOPBACK_HOSTNAMES.has(hostname)) return next()
      res.status(403).json({ error: "Host not allowed" })
    })
  }

  app.use(cors({ origin: (origin, done) => done(null, origin !== undefined && allowedOrigins.includes(origin)) }))

  const sessions = new Map<string, { transport: SSEServerTransport; server: McpServer }>()

  app.get("/sse", async (_req, res) => {
    const transport = new SSEServerTransport("/message", res)
    const server = startServer()
    const { sessionId } = transport
    sessions.set(sessionId, { transport, server })
    Logger.info(`New SSE connection: ${sessionId}`)

    res.on("close", () => {
      Logger.info(`SSE connection closed: ${sessionId}`)
      sessions.delete(sessionId)
      server.close().catch((error) => Logger.error(`Error closing session ${sessionId}:`, error))
    })

    try {
      await server.connect(transport)
    } catch (error) {
      Logger.error(`Failed to open SSE session ${sessionId}:`, error)
      sessions.delete(sessionId)
      if (!res.headersSent) res.status(500).json({ error: "Failed to open session" })
    }
  })

  // The transport reads the raw body itself, so no JSON body parser runs before it.
  app.post("/message", async (req, res) => {
    const session = sessions.get(String(req.query.sessionId ?? ""))
    if (!session) {
      res.status(404).json({ error: "Session not found" })
      return
    }
    await session.transport.handlePostMessage(req, res)
  })

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", mode: "sse", sessions: sessions.size })
  })

  return app
}

// Start the server in SSE mode
export const startSSEServer = async (): Promise<Server | undefined> => {
  const options = resolveListenOptions()
  try {
    const app = createSSEApp(options)
    const httpServer = await new Promise<Server>((resolve, reject) => {
      const listening = app.listen(options.port, options.host, () => resolve(listening))
      listening.once("error", reject)
    })
    const shown = options.host.includes(":") ? `[${options.host}]` : options.host
    Logger.info(`Binance MCP Server running on SSE mode at http://${shown}:${options.port}`)
    Logger.info(`SSE endpoint: http://${shown}:${options.port}/sse`)
    return httpServer
  } catch (error) {
    Logger.error("Error starting Binance MCP SSE server:", error)
  }
}
