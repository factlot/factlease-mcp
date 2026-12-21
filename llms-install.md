# Fact Lease MCP Server — Automated Setup Guide for Cline & Coding Agents

Fact Lease requires **zero API keys, zero environment variables, and zero npm dependencies** (pure Node.js >= 18).

## Option 1: Direct Streamable HTTP MCP (Recommended if your client supports remote HTTP MCP)

Add `factlease` to your MCP settings JSON:

```json
{
  "mcpServers": {
    "factlease": {
      "url": "https://factlease.com/mcp",
      "type": "streamableHttp"
    }
  }
}
```

## Option 2: Local Stdio Bridge (Works in all stdio MCP clients including Cline)

Option 2A — Run directly via `npx`:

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

Option 2B — Clone this repository (`git clone https://github.com/factlot/factlease-mcp.git`) and point `command` at `node`:

```json
{
  "mcpServers": {
    "factlease": {
      "command": "node",
      "args": ["/absolute/path/to/factlease-mcp/bin/factlease-mcp.mjs", "mcp"]
    }
  }
}
```
