// Make a separate import folder. Never read or store a user's key.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

export function stage(destination, { oauth = false, readOnly = false } = {}) {
  const root = new URL("../", import.meta.url);
  const config = JSON.parse(readFileSync(new URL(oauth ? "examples/oauth.json" : "mcp.json", root), "utf8"));
  const server = config.mcpServers.context;
  if (readOnly) {
    const endpoint = new URL(server.url);
    endpoint.searchParams.set("read_only", "true");
    server.url = endpoint.href;
  }
  const files = ["plugin.json", "LICENSE", "README.md", "assets/logo.svg", "SECURITY.md", "CONTRIBUTING.md",
    "docs/assets/context-kiro.png", "docs/field-guide.md",
    "dev.kiro/INSTRUCTIONS.md", "dev.kiro/steering/sources-and-permissions.md"];
  for (const entry of readdirSync(new URL("skills/", root), { withFileTypes: true })) {
    if (entry.isDirectory()) files.push(`skills/${entry.name}/SKILL.md`);
  }
  mkdirSync(destination);
  for (const name of files) {
    const target = join(destination, name);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(new URL(name, root), target);
  }
  writeFileSync(join(destination, "mcp.json"), JSON.stringify(config, null, 2) + "\n");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [directory, ...flags] = process.argv.slice(2);
  if (!directory || directory.startsWith("-") || flags.some(f => !["--oauth", "--read-only"].includes(f))) {
    throw new Error("Usage: node scripts/stage.mjs NEW_DIRECTORY [--oauth] [--read-only]");
  }
  stage(resolve(directory), { oauth: flags.includes("--oauth"), readOnly: flags.includes("--read-only") });
  console.log("Ready to import:", resolve(directory));
}
