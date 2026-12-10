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

<!-- pq-crypto:start -->
## Cryptography and post-quantum readiness

Reviewed 2026-12-10 against NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA), NIST IR 8547 and NSA CNSA 2.0.

| Area | What this repository uses | Quantum status |
|---|---|---|
| Transport (Node.js) | TLS comes from the OpenSSL bundled with Node. `engines.node` is `^22.20.0 \|\| >=24.5.0`. | Node 22.20+ and 24.5+ bundle OpenSSL 3.5, which offers the hybrid X25519MLKEM768 key exchange (X25519 plus ML-KEM-768, FIPS 203) by default. Node 18 and 20 are end of life and bundle OpenSSL 3.0, which cannot negotiate it. |
| EVM keys | EVM accounts and transactions are signed with secp256k1 ECDSA. | Quantum-vulnerable, on the same IR 8547 dates as ECDSA. Only an Ethereum protocol change (for example account abstraction with a post-quantum verifier) can move account keys. |

Dates that apply: NIST IR 8547 (final, October 2026) deprecates quantum-vulnerable signatures and key establishment (RSA, ECDSA, EdDSA, ECDH) after 2030 and disallows them after 2035, and disallows 112-bit symmetric ciphers in 2030. CNSA 2.0 requires quantum-resistant algorithms in new US National Security System acquisitions from 2027-01-01. AES-256 and SHA-256 or stronger keep their security margin against quantum search.

Report a weakness in this section the same way as any other vulnerability. To re-run the scan: `node scripts/pq-scan.mjs <path-to-this-repo>` from [nirholas/three.ws](https://github.com/nirholas/three.ws).
<!-- pq-crypto:end -->
