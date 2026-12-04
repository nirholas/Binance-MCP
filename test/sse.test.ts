// Drives the SSE transport with the real MCP SDK client, the way Cursor or any
// other SSE capable client connects after `npm run start:sse`.
import assert from "node:assert/strict"
import { request, type Server } from "node:http"
import type { AddressInfo } from "node:net"
import { after, before, test } from "node:test"

import { Client } from "@modelcontextprotocol/sdk/client/index.js"
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js"

import { createSSEApp, resolveListenOptions } from "../src/server/sse.js"

let httpServer: Server
let baseUrl: string

before(async () => {
  const app = createSSEApp({ host: "127.0.0.1", allowedOrigins: [] })
  await new Promise<void>((resolve) => {
    httpServer = app.listen(0, "127.0.0.1", resolve)
  })
  baseUrl = `http://127.0.0.1:${(httpServer.address() as AddressInfo).port}`
})

after(async () => {
  httpServer.closeAllConnections()
  await new Promise((resolve) => httpServer.close(resolve))
})

async function connectClient(name: string): Promise<Client> {
  const client = new Client({ name, version: "1.0.0" })
  await client.connect(new SSEClientTransport(new URL(`${baseUrl}/sse`)))
  return client
}

test("an SSE client can initialize and list tools", { timeout: 120_000 }, async () => {
  const client = await connectClient("sse-test")
  try {
    const { tools } = await client.listTools()
    assert.ok(tools.some((tool) => tool.name === "BinanceTickerPrice"))
  } finally {
    await client.close()
  }
})

test("two SSE clients can be connected at the same time", { timeout: 120_000 }, async () => {
  const first = await connectClient("sse-test-first")
  const second = await connectClient("sse-test-second")
  try {
    const [firstTools, secondTools] = await Promise.all([first.listTools(), second.listTools()])
    assert.ok(firstTools.tools.length > 0)
    assert.equal(secondTools.tools.length, firstTools.tools.length)
  } finally {
    await first.close()
    await second.close()
  }
})

test("a message for an unknown session is rejected with 404", async () => {
  const response = await fetch(`${baseUrl}/message?sessionId=does-not-exist`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" })
  })
  assert.equal(response.status, 404)
})

test("cross-origin browser requests get no CORS grant unless the origin is allowed", async () => {
  const response = await fetch(`${baseUrl}/health`, { headers: { Origin: "https://attacker.example" } })
  assert.equal(response.status, 200)
  assert.equal(response.headers.get("access-control-allow-origin"), null)
})

test("an explicitly allowed origin gets a CORS grant", async () => {
  const app = createSSEApp({ host: "127.0.0.1", allowedOrigins: ["https://app.example"] })
  const server = await new Promise<Server>((resolve) => {
    const listening = app.listen(0, "127.0.0.1", () => resolve(listening))
  })
  try {
    const { port } = server.address() as AddressInfo
    const response = await fetch(`http://127.0.0.1:${port}/health`, {
      headers: { Origin: "https://app.example" }
    })
    assert.equal(response.headers.get("access-control-allow-origin"), "https://app.example")
  } finally {
    await new Promise((resolve) => server.close(resolve))
  }
})

test("the SSE server listens on loopback port 3002 unless told otherwise", () => {
  assert.deepEqual(resolveListenOptions({}), { host: "127.0.0.1", port: 3002, allowedOrigins: [] })
  assert.deepEqual(
    resolveListenOptions({
      HOST: "0.0.0.0",
      PORT: "8080",
      ALLOWED_ORIGINS: "https://app.example, https://other.example"
    }),
    { host: "0.0.0.0", port: 8080, allowedOrigins: ["https://app.example", "https://other.example"] }
  )
})

test("a request addressed to another hostname is refused while bound to loopback", async () => {
  // A DNS-rebinding page reaches the loopback server under a hostname it controls.
  const { port } = httpServer.address() as AddressInfo
  const status = await new Promise<number | undefined>((resolve, reject) => {
    const req = request({ host: "127.0.0.1", port, path: "/health", headers: { Host: "rebind.example" } }, (res) => {
      res.resume()
      resolve(res.statusCode)
    })
    req.on("error", reject)
    req.end()
  })
  assert.equal(status, 403)
})
