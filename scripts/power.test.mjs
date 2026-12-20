import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { stage } from "./stage.mjs";

const root = new URL("../", import.meta.url);
const read = name => readFileSync(new URL(name, root), "utf8");
const groups = {
  research: ["search", "answer", "enrich"],
  site: ["map", "crawl"],
  extract: ["scrape"],
  brand: ["brand"],
  jobs: ["batch", "manage_batch", "monitor", "manage_monitor", "webhooks", "retry_webhook"],
  browser: ["browser_profiles", "interact"],
  support: ["usage", "logs", "feedback"]
};
const schema = "https://agent-plugins.org/schemas/1.0.0/";
const url = "https://mcp.context.dev/mcp?profile=full&auth=required";

test("Kiro activation and guidance cover the full catalog", () => {
  const plugin = JSON.parse(read("plugin.json"));
  assert.equal(plugin.$schema, schema + "plugin.schema.json");
  assert.equal(plugin.name, "context-dev");
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
  assert.ok(plugin.author.name && plugin.description && plugin.keywords.includes("context.dev"));
  assert.equal(new Set(Object.values(groups).flat()).size, 18);
  const overview = read("dev.kiro/INSTRUCTIONS.md");
  assert.deepEqual(readdirSync(new URL("skills/", root)).sort(), Object.keys(groups).map(k => "context-" + k).sort());
  for (const [key, tools] of Object.entries(groups)) {
    const name = "context-" + key;
    const skill = read("skills/" + name + "/SKILL.md");
    assert.ok(skill.startsWith("---\nname: " + name + "\ndescription: "));
    assert.ok(overview.includes(name));
    for (const tool of tools) {
      for (const content of [skill, overview, read("README.md")]) {
        assert.ok(content.includes("`" + tool + "`"), name + " missing " + tool);
      }
    }
  }
});

for (const oauth of [false, true]) {
  for (const readOnly of [false, true]) {
    test((oauth ? "OAuth" : "API key") + (readOnly ? " read-only" : " full"), t => {
      const temp = mkdtempSync(join(tmpdir(), "context-kiro-"));
      t.after(() => rmSync(temp, { recursive: true, force: true }));
      const dir = join(temp, "context-dev");
      stage(dir, { oauth, readOnly });
      assert.throws(() => stage(dir), { code: "EEXIST" });
      const expected = { type: "streamable-http", url: url + (readOnly ? "&read_only=true" : "") };
      if (!oauth) expected.headers = { Authorization: "Bearer ${CONTEXT_API_KEY}" };
      const config = JSON.parse(readFileSync(join(dir, "mcp.json"), "utf8"));
      assert.deepEqual(config, { $schema: schema + "mcp.schema.json", mcpServers: { context: expected } });
      assert.deepEqual(readdirSync(dir).sort(), ["CONTRIBUTING.md", "LICENSE", "README.md", "SECURITY.md", "assets", "dev.kiro", "docs", "mcp.json", "plugin.json", "skills"]);
      for (const name of readdirSync(dir, { recursive: true })) {
        if (name.endsWith(".md") || name === "plugin.json") {
          assert.equal(readFileSync(join(dir, name), "utf8"), read(name));
        }
      }
    });
  }
}

test("the packaged README and field guide have no broken local links", t => {
  const temp = mkdtempSync(join(tmpdir(), "context-docs-"));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const dir = join(temp, "power");
  stage(dir);
  const files = readdirSync(dir, { recursive: true });
  for (const file of files.filter(name => name.endsWith(".md"))) {
    const text = readFileSync(join(dir, file), "utf8");
    for (const [, href] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^(https:|mailto:)/.test(href)) continue;
      const [path, anchor] = href.split("#");
      const target = new URL(path, "file:///" + file).pathname.slice(1);
      assert.ok(files.includes(target), file + " links to missing " + target);
      if (anchor) {
        const titles = [...readFileSync(join(dir, target), "utf8").matchAll(/^#+ (.+)$/gm)];
        assert.ok(titles.some(([, title]) => title.toLowerCase().replaceAll(" ", "-") === anchor), href);
      }
    }
  }
});
