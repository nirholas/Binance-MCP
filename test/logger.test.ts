// The stdio transport uses stdout for JSON-RPC frames, so a single log line
// written there breaks the client's parser. Every log level must go to stderr.
import assert from "node:assert/strict"
import { test } from "node:test"

import Logger from "../src/utils/logger.js"

function captureStreams(run: () => void): { stdout: string; stderr: string } {
  const captured = { stdout: "", stderr: "" }
  const originalStdoutWrite = process.stdout.write
  const originalStderrWrite = process.stderr.write

  process.stdout.write = ((chunk: string | Uint8Array) => {
    captured.stdout += chunk.toString()
    return true
  }) as typeof process.stdout.write
  process.stderr.write = ((chunk: string | Uint8Array) => {
    captured.stderr += chunk.toString()
    return true
  }) as typeof process.stderr.write

  try {
    run()
  } finally {
    process.stdout.write = originalStdoutWrite
    process.stderr.write = originalStderrWrite
  }

  return captured
}

test("info, warn and error logs go to stderr and never to stdout", () => {
  const { stdout, stderr } = captureStreams(() => {
    Logger.info("server is up")
    Logger.warn("careful")
    Logger.error("boom")
  })

  assert.equal(stdout, "")
  assert.match(stderr, /\[INFO\] server is up/)
  assert.match(stderr, /\[WARN\] careful/)
  assert.match(stderr, /\[ERROR\] boom/)
})
