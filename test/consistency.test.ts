import { test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

import { registerBinance } from "../src/binance.js"

const root = join(import.meta.dirname, "..")
const read = (path: string) => readFileSync(join(root, path), "utf8")

/** Number of tools the server really registers, counted the way the MCP SDK sees them. */
function registeredToolCount(): number {
  let count = 0
  const counter = new Proxy(
    {},
    {
      get: (_target, key) =>
        key === "tool" || key === "registerTool"
          ? () => {
              count += 1
            }
          : () => undefined,
    },
  )
  registerBinance(counter as never)
  return count
}

const SITE = "https://binance-mcp.modelcontextprotocol.name"

test("every file that states a tool count states the registered count", () => {
  const n = registeredToolCount()
  assert.ok(n > 100, `expected a large registered set, got ${n}`)
  const files = [
    "README.md",
    "package.json",
    "server.json",
    "llms.txt",
    "llms-full.txt",
    "docs/index.html",
    "docs/llms.txt",
    "docs/llms-full.txt",
    "docs/TOOLS_REFERENCE.md",
  ]
  for (const file of files) {
    assert.ok(existsSync(join(root, file)), `${file} is missing`)
    const text = read(file)
    const stated = [...text.matchAll(/\b(\d{2,4})\+?\s+(?:Binance\s+)?tools\b/gi)].map((m) => Number(m[1]))
    assert.ok(stated.length > 0, `${file} does not state a tool count`)
    for (const value of stated) {
      assert.equal(value, n, `${file} says ${value} tools but the server registers ${n}`)
    }
  }
})

test("the Claude Code plugin forwards both credentials the server reads", () => {
  const mcp = JSON.parse(read("plugins/binance-mcp/.mcp.json")) as {
    mcpServers: Record<string, { env: Record<string, string> }>
  }
  const env = mcp.mcpServers.binance.env
  assert.ok("BINANCE_API_KEY" in env)
  assert.ok("BINANCE_API_SECRET" in env, "signed tools fail without BINANCE_API_SECRET")
})

test("published docs use the real package name and secret variable", () => {
  for (const file of ["docs/openrouter.md", "docs/QUICK_START.md", "docs/getting-started.md"]) {
    const text = read(file)
    assert.ok(!text.includes("BINANCE_SECRET_KEY"), `${file} uses a variable the server does not read`)
    assert.ok(!/@nirholas\/binance-mcp(?!-server)/.test(text), `${file} names an unpublished package`)
    assert.ok(!text.includes("ts-node"), `${file} runs the server with a tool that is not installed`)
  }
})

test("no file calls the proprietary LICENSE MIT or the code open source", () => {
  assert.ok(/All rights reserved/i.test(read("LICENSE")))
  for (const file of ["README.md", "llms.txt", "llms-full.txt", "docs/llms-full.txt"]) {
    const text = read(file)
    assert.ok(!/license[d]?:?\s+(?:under the\s+)?MIT/i.test(text), `${file} says MIT`)
    assert.ok(!/open[- ]source/i.test(text), `${file} calls the project open source`)
  }
})

test("the docs site home page carries the metadata crawlers read without running JavaScript", () => {
  const html = read("docs/index.html")
  const version = (JSON.parse(read("package.json")) as { version: string }).version
  assert.ok(html.includes(`v${version}`), `docs/index.html does not show v${version}`)
  assert.ok(html.includes(`"softwareVersion": "${version}"`), "JSON-LD softwareVersion is stale")
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1] ?? ""
  assert.ok(title.length >= 30 && title !== "Binance-MCP documentation", `weak title: ${title}`)
  assert.ok(html.includes(`<link rel="canonical" href="${SITE}/">`))
  for (const tag of ["og:title", "og:description", "og:image", "og:url", "og:type", "og:site_name"]) {
    assert.ok(html.includes(`property="${tag}"`), `missing ${tag}`)
  }
  for (const tag of ["twitter:card", "twitter:title", "twitter:description", "twitter:image"]) {
    assert.ok(html.includes(`name="${tag}"`), `missing ${tag}`)
  }
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1] ?? ""
  assert.ok(image.startsWith(`${SITE}/`), "og:image must be an absolute URL on the site")
  assert.ok(existsSync(join(root, "docs", image.slice(SITE.length + 1))), "og:image file is missing from docs/")

  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  assert.ok(blocks.length > 0, "no JSON-LD block")
  const graph = blocks.flatMap((b) => {
    const data = JSON.parse(b[1]) as { "@graph"?: Array<Record<string, unknown>> }
    return data["@graph"] ?? [data as Record<string, unknown>]
  })
  const types = graph.map((g) => g["@type"])
  assert.ok(types.includes("SoftwareApplication") || types.includes("SoftwareSourceCode"))
  assert.ok(types.includes("WebSite"))
  assert.ok(!JSON.stringify(graph).includes("aggregateRating"))
})

test("the site ships the root files crawlers and agents fetch, as real files", () => {
  for (const file of [
    "docs/llms.txt",
    "docs/llms-full.txt",
    "docs/robots.txt",
    "docs/sitemap.xml",
    "docs/.well-known/security.txt",
    "docs/404.html",
  ]) {
    assert.ok(existsSync(join(root, file)), `${file} is missing`)
  }
  const robots = read("docs/robots.txt")
  assert.ok(robots.includes(`Sitemap: ${SITE}/sitemap.xml`))
  for (const bot of ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"]) {
    assert.ok(robots.includes(`User-agent: ${bot}`), `robots.txt does not name ${bot}`)
  }
  assert.ok(!/^Disallow:\s*\/\s*$/m.test(robots), "robots.txt must not block the whole site")

  const sitemap = read("docs/sitemap.xml")
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  assert.ok(urls.length >= 3)
  for (const url of urls) {
    assert.ok(url.startsWith(SITE), `${url} is not on the site`)
    const path = url.slice(SITE.length).replace(/^\//, "") || "index.html"
    assert.ok(existsSync(join(root, "docs", path)), `${url} has no file in docs/`)
  }

  const security = read("docs/.well-known/security.txt")
  assert.ok(security.includes("Contact: https://github.com/nirholas/Binance-MCP/security/advisories/new"))
  const expires = security.match(/^Expires:\s*(.+)$/m)?.[1] ?? ""
  const when = Date.parse(expires)
  assert.ok(when > Date.now(), "security.txt has expired")
  assert.ok(when - Date.now() < 366 * 24 * 3600 * 1000, "security.txt Expires is more than a year away")

  const llms = read("docs/llms.txt")
  assert.ok(llms.startsWith("# "), "llms.txt must start with an H1")
  assert.ok(llms.includes(SITE))
})
