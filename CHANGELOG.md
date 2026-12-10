# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Fixed

- The Claude Code plugin forwards `BINANCE_API_SECRET` as well as `BINANCE_API_KEY`, so signed tools work inside the plugin.
- Documentation: the Binance.US pages that described tools this server does not register moved to `archive/binance-us-docs/`. The quick start, security guide, examples, OpenRouter page and tools reference now describe the 195 registered tools, the real package name and the real `BINANCE_API_SECRET` variable.
- The documentation site has a real title, canonical URL, Open Graph and Twitter tags, JSON-LD, `llms.txt`, `llms-full.txt`, `robots.txt`, `sitemap.xml`, `security.txt` and a 404 page.
- `npm run docs:tools` regenerates `docs/TOOLS_REFERENCE.md` from the registered tools, and `test/consistency.test.ts` fails when a stated tool count differs from the registered one.

## [1.0.5] - 2026-12-10

### Fixed

- SSE mode: every client gets its own MCP session, keyed by the session id the transport announces, so messages reach their session and several clients can connect at once.
- SSE mode listens on `127.0.0.1` by default, refuses requests addressed to non-loopback hostnames while bound there, and grants CORS only to origins listed in `ALLOWED_ORIGINS`.
- Every log level writes to stderr, so stdio mode keeps stdout clean for JSON-RPC.

## [1.0.0] - 2026-02-11

### Added

- Initial release
