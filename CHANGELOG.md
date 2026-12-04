# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Fixed

- SSE mode: every client gets its own MCP session, keyed by the session id the transport announces, so messages reach their session and several clients can connect at once.
- SSE mode listens on `127.0.0.1` by default, refuses requests addressed to non-loopback hostnames while bound there, and grants CORS only to origins listed in `ALLOWED_ORIGINS`.
- Every log level writes to stderr, so stdio mode keeps stdout clean for JSON-RPC.

## [1.0.0] - 2026-02-11

### Added

- Initial release
