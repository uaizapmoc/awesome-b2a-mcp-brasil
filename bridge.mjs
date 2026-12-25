#!/usr/bin/env node
// Zero-dependency stdio-to-Streamable-HTTP bridge for Uai B2A Hub MCP
import readline from "node:readline";

const MCP_URL = process.env.UAI_B2A_MCP_URL || "https://b2a.uaidigital.com/mcp";
const API_KEY = process.env.UAI_B2A_API_KEY || "";

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let parsed;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return;
  }

  const headers = { "Content-Type": "application/json" };
  if (API_KEY) headers["X-API-Key"] = API_KEY;

  try {
    const resp = await fetch(MCP_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(parsed),
    });
    if (resp.status === 202) return;
    const text = await resp.text();
    if (text.trim()) process.stdout.write(text.trim() + "\n");
  } catch (err) {
    if (parsed && parsed.id !== undefined) {
      const out = {
        jsonrpc: "2.0",
        id: parsed.id,
        error: { code: -32000, message: String(err?.message || err) },
      };
      process.stdout.write(JSON.stringify(out) + "\n");
    }
  }
});
