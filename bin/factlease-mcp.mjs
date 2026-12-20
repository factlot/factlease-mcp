#!/usr/bin/env node
/**
 * Fact Lease MCP Stdio Bridge & Commercial Asking-Rent CLI (`factlease-mcp` / `factlease`).
 *
 * - Default (no CLI subcommand): runs an MCP JSON-RPC 2.0 stdio server that bridges every
 *   request directly to the keyless hosted Streamable HTTP endpoint `https://factlease.com/mcp`,
 *   giving stdio-only MCP clients (Claude Desktop, Cursor stdio, Cline, Goose, Zed, Windsurf)
 *   zero-dependency access to live Houston & San Antonio commercial asking-rent observations.
 * - CLI subcommands (`stats`, `search`, `citations`, `tools`, `--help`, `--version`):
 *   queries the live Fact Lease REST / MCP endpoints from any terminal or agent shell.
 */
import readline from "node:readline";

const VERSION = "1.0.0";
const DEFAULT_ORIGIN = (process.env.FACTLEASE_ORIGIN || "https://factlease.com").replace(/\/+$/, "");
const MCP_URL = `${DEFAULT_ORIGIN}/mcp`;

function printHelp() {
  process.stdout.write(
    [
      `factlease-mcp v${VERSION} — Official Fact Lease MCP Server & Commercial Asking-Rent CLI`,
      "",
      "Usage:",
      "  factlease-mcp                         Start MCP stdio server (bridges to https://factlease.com/mcp)",
      "  factlease stats [--market houston]    Fetch live market asking-rent median & suite counts (JSON)",
      "  factlease search [options]            Search published commercial suites across Houston & San Antonio",
      "  factlease citations [--market all]    List citable market & submarket report URLs",
      "  factlease tools                       List available MCP tools from https://factlease.com/mcp",
      "  factlease --version                   Print CLI version",
      "  factlease --help                      Show this help message",
      "",
      "Search options:",
      "  --market, --city <houston|san-antonio|all>  Market filter (default: all)",
      "  --type <office|industrial|retail|flex|medical>  Property type filter",
      "  --zip <77002>                               5-digit ZIP code filter",
      "  --submarket <Downtown>                      Submarket or corridor filter",
      "  --q <text>                                  Free-text building, street, or brokerage query",
      "  --min-sf <number>                           Minimum suite square footage",
      "  --max-sf <number>                           Maximum suite square footage",
      "  --disclosed                                 Only suites with disclosed $/SF/yr asking rent",
      "  --limit <1..50>                             Max results (default: 10)",
      "",
      "Environment:",
      "  FACTLEASE_ORIGIN   Override https://factlease.com origin",
      "",
    ].join("\n"),
  );
}

function parseFlags(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith("--")) continue;
    const key = arg.slice(2);
    if (key === "disclosed" || key === "help" || key === "version") {
      flags[key] = true;
    } else if (i + 1 < argv.length) {
      flags[key] = argv[++i];
    }
  }
  return flags;
}

async function callRemoteMcp(payload) {
  const res = await fetch(MCP_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": `factlease-mcp/${VERSION} (+https://github.com/factlot/factlease-mcp)`,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(20_000),
  });
  if (res.status === 202 || res.status === 204) return null;
  const text = await res.text();
  if (!text) return null;
  return JSON.parse(text);
}

async function runCli(cmd, rest) {
  const flags = parseFlags(rest);
  if (cmd === "tools") {
    const out = await callRemoteMcp({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} });
    process.stdout.write(JSON.stringify(out?.result ?? out, null, 2) + "\n");
    return;
  }
  if (cmd === "stats") {
    const args = {};
    if (flags.market || flags.city) args.market = flags.market || flags.city;
    const out = await callRemoteMcp({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "ledger_stats", arguments: args },
    });
    const payload = out?.result?.structuredContent ?? out?.result ?? out;
    process.stdout.write(JSON.stringify(payload, null, 2) + "\n");
    return;
  }
  if (cmd === "citations") {
    const args = {};
    if (flags.market || flags.city) args.market = flags.market || flags.city;
    const out = await callRemoteMcp({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "citation_urls", arguments: args },
    });
    const payload = out?.result?.structuredContent ?? out?.result ?? out;
    process.stdout.write(JSON.stringify(payload, null, 2) + "\n");
    return;
  }
  if (cmd === "search") {
    const args = {};
    if (flags.market || flags.city) args.market = flags.market || flags.city;
    if (flags.type) args.type = flags.type;
    if (flags.zip) args.zip = flags.zip;
    if (flags.submarket) args.submarket = flags.submarket;
    if (flags.q) args.q = flags.q;
    if (flags["min-sf"] !== undefined) args.min_sf = Number(flags["min-sf"]);
    if (flags["max-sf"] !== undefined) args.max_sf = Number(flags["max-sf"]);
    if (flags.disclosed) args.rent_disclosed = true;
    if (flags.limit !== undefined) args.limit = Number(flags.limit);
    const out = await callRemoteMcp({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "search_suites", arguments: args },
    });
    const payload = out?.result?.structuredContent ?? out?.result ?? out;
    process.stdout.write(JSON.stringify(payload, null, 2) + "\n");
    return;
  }
  process.stderr.write(`Unknown subcommand: ${cmd}\nRun 'factlease-mcp --help' for usage.\n`);
  process.exitCode = 1;
}

async function runStdioBridge() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let msg;
    try {
      msg = JSON.parse(trimmed);
    } catch {
      process.stdout.write(
        JSON.stringify({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }) + "\n",
      );
      continue;
    }
    const isNotification =
      !Array.isArray(msg) && (msg.id === undefined || String(msg.method || "").startsWith("notifications/"));
    try {
      const reply = await callRemoteMcp(msg);
      if (!isNotification && reply !== null) {
        process.stdout.write(JSON.stringify(reply) + "\n");
      }
    } catch (err) {
      if (!isNotification) {
        process.stdout.write(
          JSON.stringify({
            jsonrpc: "2.0",
            id: msg?.id ?? null,
            error: {
              code: -32603,
              message: `Upstream Fact Lease MCP bridge error: ${err instanceof Error ? err.message : String(err)}`,
            },
          }) + "\n",
        );
      }
    }
  }
}

const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  printHelp();
} else if (args.includes("--version") || args.includes("-v")) {
  process.stdout.write(`${VERSION}\n`);
} else if (args.length > 0 && !args[0].startsWith("-")) {
  runCli(args[0], args.slice(1)).catch((err) => {
    process.stderr.write(`Error: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
  });
} else {
  runStdioBridge().catch((err) => {
    process.stderr.write(`Fatal stdio bridge error: ${err instanceof Error ? err.message : String(err)}\n`);
    process.exitCode = 1;
  });
}
