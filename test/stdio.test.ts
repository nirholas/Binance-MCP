// Starts the real server over stdio the way an MCP client does and checks the
// wire: stdout must carry nothing but JSON-RPC messages.
import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import path from "node:path"
import { test } from "node:test"
import { fileURLToPath } from "node:url"

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")

interface JsonRpcResponse {
  jsonrpc: string
  id?: number
  result?: { tools?: { name: string }[] }
}

test("stdio server emits only JSON-RPC on stdout and lists its tools", { timeout: 240_000 }, async () => {
  const child = spawn(process.execPath, ["--import", "tsx", "src/index.ts"], {
    cwd: repoRoot,
    env: { ...process.env, LOG_LEVEL: "INFO" },
    stdio: ["pipe", "pipe", "pipe"]
  })

  const lines: string[] = []
  let buffer = ""
  let stderr = ""
  child.stderr.on("data", (chunk: Buffer) => {
    stderr += chunk.toString()
  })

  const toolsListed = new Promise<JsonRpcResponse>((resolve, reject) => {
    child.stdout.on("data", (chunk: Buffer) => {
      buffer += chunk.toString()
      let newline = buffer.indexOf("\n")
      while (newline !== -1) {
        const line = buffer.slice(0, newline)
        buffer = buffer.slice(newline + 1)
        newline = buffer.indexOf("\n")
        if (line.trim() === "") continue
        lines.push(line)
        try {
          const message = JSON.parse(line) as JsonRpcResponse
          if (message.id === 2) resolve(message)
        } catch {
          reject(new Error(`stdout carried a non JSON-RPC line: ${line}`))
        }
      }
    })
    child.on("exit", (code) => reject(new Error(`server exited early with code ${code}: ${stderr}`)))
  })

  const send = (message: object) => child.stdin.write(JSON.stringify(message) + "\n")
  send({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: {
      protocolVersion: "2025-03-26",
      capabilities: {},
      clientInfo: { name: "stdio-test", version: "1.0.0" }
    }
  })
  send({ jsonrpc: "2.0", method: "notifications/initialized" })
  send({ jsonrpc: "2.0", id: 2, method: "tools/list" })

  try {
    const response = await toolsListed
    const tools = response.result?.tools ?? []
    assert.ok(tools.length > 0, "tools/list returned no tools")
    assert.ok(tools.some((tool) => tool.name === "BinanceTickerPrice"))
    for (const line of lines) {
      assert.equal((JSON.parse(line) as JsonRpcResponse).jsonrpc, "2.0")
    }
    assert.match(stderr, /running on stdio mode/, "the startup log line should be on stderr")
  } finally {
    child.removeAllListeners("exit")
    child.kill("SIGTERM")
  }
})
