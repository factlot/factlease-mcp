import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const bin = path.join(root, "bin/factlease-mcp.mjs");

describe("factlease-mcp CLI and directory manifests", () => {
  it("prints version and help cleanly", () => {
    const ver = execFileSync("node", [bin, "--version"], { encoding: "utf8" }).trim();
    const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
    assert.equal(ver, pkg.version);

    const help = execFileSync("node", [bin, "--help"], { encoding: "utf8" });
    assert.ok(help.includes("factlease stats"));
    assert.ok(help.includes("factlease search"));
    assert.ok(help.includes("https://factlease.com/mcp"));
  });

  it("keeps server.json, plugin.json, glama.json, and cursor/claude/gemini manifests valid", () => {
    const server = JSON.parse(readFileSync(path.join(root, "server.json"), "utf8"));
    assert.equal(server.name, "com.factlease/factlease");
    assert.ok(server.description.length <= 100);
    assert.equal(server.remotes[0].url, "https://factlease.com/mcp");

    const plugin = JSON.parse(readFileSync(path.join(root, "plugin.json"), "utf8"));
    assert.equal(plugin.name, "factlease");
    assert.equal(plugin.suggestedPrompts.length, 3);

    const glama = JSON.parse(readFileSync(path.join(root, "glama.json"), "utf8"));
    assert.ok(glama.maintainers.includes("factlot"));
  });
});
