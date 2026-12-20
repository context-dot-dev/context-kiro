// Local by default. Even the optional network probe sends no credentials.
import { readFileSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";

const flags = process.argv.slice(2);
if (flags.some(flag => flag !== "--online")) {
  console.error("Usage: node scripts/doctor.mjs [--online]");
  process.exit(2);
}
const root = new URL("../", import.meta.url);
const read = name => JSON.parse(readFileSync(new URL(name, root), "utf8"));
const endpoint = "https://mcp.context.dev/mcp?profile=full&auth=required";
const report = (ok, line) => {
  console.log(ok ? "  ✓" : "  ×", line);
  if (!ok) process.exitCode = 1;
};

try {
  const manifest = read("plugin.json");
  const config = read("mcp.json").mcpServers;
  const server = config.context;
  const skills = readdirSync(new URL("skills/", root), { withFileTypes: true }).filter(d => d.isDirectory());
  console.log("   |\\    Context.dev for Kiro  v" + manifest.version);
  console.log(" \\_|_\\_/  " + skills.length + " skills");
  console.log(" ~~~~~~~");
  report(Object.keys(config).length === 1 && server?.type === "streamable-http" &&
    server.url === endpoint, "Full profile at mcp.context.dev");
  report(server?.headers?.Authorization === "Bearer ${CONTEXT_API_KEY}", "Key comes from the environment");
  report(skills.length === 7 && skills.every(d => readFileSync(new URL("skills/" + d.name + "/SKILL.md", root), "utf8")
    .includes("\nname: " + d.name + "\n")), "Skill names match their folders");
  const cli = spawnSync("kiro-cli", ["--version"], { encoding: "utf8" });
  console.log(cli.status === 0 ? "  · " + cli.stdout.trim() : "  · CLI unavailable. IDE import works separately.");
  console.log(process.env.CONTEXT_API_KEY?.trim()
    ? "  · Key present in this shell. Validity and IDE access are unverified."
    : "  · No key in this shell. Set CONTEXT_API_KEY before launching Kiro or stage the OAuth profile.");
  if (flags.includes("--online")) {
    const response = await fetch(endpoint, {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(15000),
      headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" })
    });
    const challenge = response.headers.get("www-authenticate") ?? "";
    report(response.status === 401 && challenge.includes('scope="api.read api.write"') &&
      challenge.includes('resource_metadata="https://mcp.context.dev/.well-known/oauth-protected-resource/mcp"'),
      "Hosted MCP sign-in challenge");
    await response.body?.cancel();
  }
} catch {
  console.error("  × Check manifest and skill files." + (flags.includes("--online") ? " Also check network access to mcp.context.dev." : ""));
  process.exitCode = 1;
}
