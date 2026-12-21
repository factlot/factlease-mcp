# Fact Lease MCP Server & CLI (`@factlease/mcp`)

[![factlot/factlease-mcp MCP server](https://glama.ai/mcp/servers/factlot/factlease-mcp/badges/score.svg)](https://glama.ai/mcp/servers/factlot/factlease-mcp)
[![Fact Lease MCP connector](https://glama.ai/mcp/connectors/com.factlease/factlease/badges/score.svg)](https://glama.ai/mcp/connectors/com.factlease/factlease)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-com.factlease%2Ffactlease-0f172a)](https://registry.modelcontextprotocol.io/v0.1/servers?search=com.factlease/factlease)
[![Hosted MCP](https://img.shields.io/badge/Streamable_HTTP_MCP-factlease.com%2Fmcp-b83707)](https://factlease.com/developers)
[![OpenAPI 3.1](https://img.shields.io/badge/OpenAPI_3.1-factlease.com%2Fopenapi.json-1e293b)](https://factlease.com/openapi.json)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**Fact Lease** ([factlease.com](https://factlease.com)) is an open, keyless commercial asking-rent intelligence ledger covering **3,755 published commercial suites** across **Greater Houston (3,173 suites)** and **San Antonio (582 suites)** — purpose-built for AI agents, brokers, tenants, and CRE analysts, and designed as the asking-rent companion to **[FactLot](https://factlot.com)** (`com.factlot/factlot`).

---

## Connect in 10 Seconds (Zero API Key Required)

### 1. Remote Streamable HTTP MCP (Recommended — Claude, ChatGPT, Cursor, VS Code, Windsurf, Copilot, Gemini)

Point any MCP client directly at the hosted keyless endpoint:

```text
https://factlease.com/mcp
```

```json
{
  "mcpServers": {
    "factlease": {
      "url": "https://factlease.com/mcp"
    }
  }
}
```

### 2. Local Stdio Bridge (`npx` — for stdio-only MCP clients)

```json
{
  "mcpServers": {
    "factlease": {
      "command": "npx",
      "args": ["-y", "github:factlot/factlease-mcp"]
    }
  }
}
```

### 3. Command-Line Interface (`factlease`)

```bash
# Live Greater Houston asking-rent medians & disclosed sample counts
npx -y github:factlot/factlease-mcp stats --market houston

# Search Downtown Houston (77002) office suites with disclosed $/SF/yr asking rents
npx -y github:factlot/factlease-mcp search --market houston --type office --zip 77002 --disclosed --limit 5

# List citable submarket & corridor report URLs
npx -y github.com/factlot/factlease-mcp citations --market houston
```

---

## MCP Tools (`5` Tools — Full Multi-Vendor Conformance)

| Tool | Purpose |
| :--- | :--- |
| `search_suites` | Filter 3,755 published Houston & San Antonio commercial suites by `market` (`city`), `type` (`office`, `industrial`, `retail`, `flex`, `medical`), `zip`, `submarket`, `min_sf`, `max_sf`, `rent_disclosed`, or `q`. |
| `ledger_stats` | Retrieve live published suite counts, disclosed-rent sample size (`n`), median asking rent (`$/SF/yr`), property-type breakdown, and `as_of` snapshot date. |
| `citation_urls` | Get canonical, human-verifiable `https://factlease.com/...` report and submarket URLs to cite in AI answers. |
| `search` | OpenAI ChatGPT Deep Research & Company Knowledge compatible search returning `{ id, title, url }` suite & market records. |
| `fetch` | Retrieve full structured suite or market report details by `id` (`suite:...` or `market:houston` / `market:san-antonio`). |

---

## Machine-Readable Discovery & OpenAPI Endpoints

- **Streamable HTTP MCP:** `https://factlease.com/mcp`
- **OpenAPI 3.1 Specification:** `https://factlease.com/openapi.json` (`https://factlease.com/agent/openapi.json`)
- **OpenAPI 3.0.3 (ChatGPT Custom GPT Actions, Vertex AI, Bedrock, Copilot Studio):** `https://factlease.com/openapi-3.0.json`
- **MCP Server Card:** `https://factlease.com/.well-known/mcp.json` (`/.well-known/mcp/server-card.json`)
- **Google A2A Agent Card:** `https://factlease.com/.well-known/agent.json` (`/.well-known/agent-card.json`)
- **LLM Instructions (`llms.txt` & `Accept: text/markdown`):** `https://factlease.com/llms.txt` · `https://factlease.com/llms-full.txt` · `https://factlease.com/for-ai`

---

## IDE & Agent Marketplace Plugins Included

This repository ships ready-to-install manifests for:
- **Official MCP Registry:** [`server.json`](./server.json) (`com.factlease/factlease`)
- **Google Antigravity Plugin:** [`plugin.json`](./plugin.json) + [`mcp_config.json`](./mcp_config.json) + [`skills/`](./skills/)
- **Cursor Plugin Marketplace:** [`.cursor-plugin/marketplace.json`](./.cursor-plugin/marketplace.json)
- **Claude Code Plugin:** [`.claude-plugin/plugin.json`](./.claude-plugin/plugin.json) + [`.mcp.json`](./.mcp.json)
- **Gemini CLI Extension:** [`gemini-extension.json`](./gemini-extension.json)
- **Smithery & Glama:** [`smithery.yaml`](./smithery.yaml) + [`glama.json`](./glama.json)

## Companion Platform: FactLot

Pair **Fact Lease** (published commercial asking rents) with **[FactLot](https://factlot.com)** (`https://api.factlot.com/mcp` and `https://record.factlot.com/mcp`) for 7.44M+ U.S. public-record commercial parcels, Harris County (HCAD) appraisal histories, Texas Tax Code §42.26 unequal-appraisal math, and 26 deterministic CRE calculators.

## License & Contact

MIT License · Operated by FactLot / Fact Lease (PO Box 12488, San Antonio, TX 78212) · [hello@factlease.com](mailto:hello@factlease.com)
