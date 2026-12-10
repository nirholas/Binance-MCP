import { test } from "node:test"
import assert from "node:assert/strict"
import { createRequire } from "node:module"

import { startServer } from "../src/server/base.js"

const require = createRequire(import.meta.url)
const pkg = require("../package.json") as { version: string }

test("the MCP server reports the version in package.json", () => {
  const server = startServer() as unknown as { server: { _serverInfo: { version: string } } }
  assert.equal(server.server._serverInfo.version, pkg.version)
})
