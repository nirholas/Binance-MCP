# Security Policy

Binance-MCP runs with your Binance API key and secret and can place orders and move funds, so security reports are handled privately and with priority.

## Reporting a Vulnerability

Please do not open a public issue, discussion or pull request that describes the vulnerability.

1. **Preferred: GitHub private vulnerability reporting.** Open [a private advisory](https://github.com/nirholas/Binance-MCP/security/advisories/new) (Security tab, then "Report a vulnerability"). Only the maintainer can read it.
2. **If that page does not offer a report form:** send a direct message to [@nichxbt on X](https://x.com/nichxbt) saying you have a security report for Binance-MCP. Do not include the details in the first message. You will get a private channel to send them through.

There is no security mailbox for this project, so those two channels are the only ones that are monitored.

### What to include

- The affected version or commit, and the transport you used (stdio or SSE)
- Steps to reproduce, or a proof of concept
- What an attacker gains (for example: reading balances, placing orders, leaking credentials)
- Any fix or mitigation you have in mind

Never include real API keys or secrets in a report. If a key was exposed while you were testing, revoke it in Binance API Management first.

### What to expect

- An acknowledgement within 7 days
- A fix or a mitigation plan for confirmed issues, coordinated with you before anything is made public
- Credit in the advisory and the changelog, unless you ask to stay anonymous

Please allow up to 90 days for a fix before public disclosure.

## Supported Versions

Fixes land on the `main` branch and in the latest release of `@nirholas/binance-mcp-server` on npm. Older releases are not patched.

| Version | Supported |
|---------|-----------|
| latest  | Yes       |

## Using the server safely

See [docs/SECURITY.md](docs/SECURITY.md) for API key permissions, IP restrictions and other operational guidance.
