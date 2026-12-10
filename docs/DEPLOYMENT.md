# Documentation Site Deployment

The documentation at [https://binance-mcp.modelcontextprotocol.name](https://binance-mcp.modelcontextprotocol.name) is the static `docs/` folder hosted on Cloudflare Pages.

| Item | Value |
|------|-------|
| Host | Cloudflare Pages, project `binance-mcp` |
| Production URL | `https://binance-mcp.modelcontextprotocol.name` |
| Headers | `docs/_headers` (security headers; `.md` files served as readable text) |
| DNS | Proxied CNAME in the `modelcontextprotocol.name` zone to `binance-mcp.pages.dev` |

## Deploy

Export `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, then from the repository root:

```bash
npx wrangler@4 pages deploy docs --project-name=binance-mcp --branch=main
```

Deploys are manual. GitHub Actions is not used for this site.

## What the site serves

`docs/` holds real files for everything crawlers and agents fetch: `index.html`, `404.html`, `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `og-image.png` and `.well-known/security.txt`. Because `404.html` exists, Cloudflare Pages answers unknown paths with a real 404 instead of the home page. Without the real files, `/llms.txt`, `/sitemap.xml` and `/.well-known/security.txt` all returned the home page as `200 text/html`.

`docs/TOOLS_REFERENCE.md` is generated: run `npm run docs:tools` after changing the registered tools. Keep the tool count in `docs/index.html` in step; `npm run test:unit` fails when it drifts.

The zone's Cloudflare managed `robots.txt` (AI Crawl Control) is prepended to `docs/robots.txt` and disallows AI training crawlers such as GPTBot and ClaudeBot. It is a zone setting in the Cloudflare dashboard, not part of this repository.

## Verify

```bash
curl -sI https://binance-mcp.modelcontextprotocol.name | head -1   # HTTP/2 200
curl -sI https://binance-mcp.modelcontextprotocol.name/llms.txt | grep -i content-type   # text/plain
curl -s https://binance-mcp.modelcontextprotocol.name/.well-known/security.txt | head -2   # Contact line
```

## Rollback

Cloudflare dashboard → Workers & Pages → binance-mcp → Deployments → pick an earlier production deployment → Rollback.
