# [![Context.dev for Kiro — a little ghost sails across a violet sea](docs/assets/context-kiro.png)](https://context.dev)

<p align="center">
  <strong>Give Kiro the web, one source at a time.</strong><br>
  Check a breaking change against your lockfile, pull data from a page, or watch a changelog.
</p>

<p align="center">
  <a href="#install">Install</a> ·
  <a href="#first-voyage">First voyage</a> ·
  <a href="#toolbox">18 tools</a> ·
  <a href="#access">Access</a> ·
  <a href="#troubleshooting">Troubleshooting</a> ·
  <a href="#privacy-and-support">Privacy &amp; support</a> ·
  <a href="https://docs.context.dev">Docs</a>
</p>

## Install

This [Kiro Power](https://kiro.dev/docs/powers/) connects to the hosted Context.dev MCP server. It needs no local server or package installation.

**1. Choose how to sign in.** For all 18 tools, create a [Context.dev API key](https://context.dev/dashboard/api-keys) and make it available as `CONTEXT_API_KEY` in the environment that launches Kiro. Approve expansion of that variable for Context.dev when prompted. Keep the value out of source files, chat and shell history. Prefer browser sign-in or read-only access? [Choose a profile first](#access).

**2. Add the Power.** Pick one route.

- **Kiro IDE** — Open **Powers → Import power from a repository URL** and enter `https://github.com/context-dot-dev/context-kiro`. For a private checkout, clone with GitHub CLI and use **Import power from a folder**.
- **Kiro CLI** — Run these commands in the directory where you keep projects.

```sh
gh repo clone context-dot-dev/context-kiro
cd context-kiro
kiro-cli powers install "$PWD"
```

**3. Check the connection.** Start a fresh conversation and ask Kiro:

> Use Context.dev to check my remaining credits. Show me which tool you used.

Look for a `usage` call and your balance. If you already connected Context.dev manually, disable the duplicate entry before testing.

## First voyage

Try one prompt. Each starts with a read or a draft, so you can inspect the result before changing anything.

<details open>
<summary><strong>01 · Can we ship this upgrade?</strong></summary>

> Use Context.dev to check the Node.js version this repo deploys against the official release schedule. Cite the support dates. If CI and production disagree, name both files. Keep private code local and don't edit anything.

Kiro should compare the deployed version with the runtime in CI. If the deployment target is unknown, it should say so.

[See the upgrade walkthrough](docs/field-guide.md#the-upgrade-check)
</details>

<details>
<summary><strong>02 · What does “free” actually buy us?</strong></summary>

> Use Context.dev to read https://vercel.com/pricing and https://www.netlify.com/pricing/. Give me a CSV of free-plan limits, the unit for each limit and a source URL per row. Leave missing limits blank.

[See the comparison walkthrough](docs/field-guide.md#the-pricing-check)
</details>

<details>
<summary><strong>03 · Tell me when the docs change</strong></summary>

> Use Context.dev to draft a daily monitor for https://nodejs.org/en/about/previous-releases. Focus on changes to support status. Show the target and interval, check for an existing monitor, then stop before creating anything.

[See the monitor walkthrough](docs/field-guide.md#the-changelog-watch)
</details>

## Toolbox

Kiro loads the relevant guidance when the Power activates. Each skill below links to the instructions the agent receives.

| Skill | When to use it | MCP tools |
| --- | --- | --- |
| [Research](skills/context-research/SKILL.md) | Find primary sources, get a cited answer or look up a professional | `search` · `answer` · `enrich` |
| [Site discovery](skills/context-site/SKILL.md) | Inventory links or read a bounded section of a site | `map` · `crawl` |
| [Extraction](skills/context-extract/SKILL.md) | Read pages, capture screenshots or extract fields into JSON | `scrape` |
| [Brand](skills/context-brand/SKILL.md) | Turn a domain into logo URLs and CSS colors | `brand` |
| [Jobs](skills/context-jobs/SKILL.md) | Manage batches, monitor pages and investigate failed deliveries | `batch` · `manage_batch` · `monitor` · `manage_monitor` · `webhooks` · `retry_webhook` |
| [Browser](skills/context-browser/SKILL.md) | Use a saved sign-in or perform approved browser actions | `browser_profiles` · `interact` |
| [Support](skills/context-support/SKILL.md) | Inspect usage and request errors or send an approved report | `usage` · `logs` · `feedback` |

## Access

| Connection | Full | Read-only | Saved browser sign-ins |
| --- | ---: | ---: | --- |
| Private key | 18 tools | 13 tools | List in either mode, use in full mode |
| OAuth | 17 tools | 12 tools | Unavailable |

To choose a different profile, run **one** command from a checkout with Node.js 22+. Each creates a fresh folder without Git history or local credentials. The destination must be new.

```sh
node scripts/stage.mjs ../kiro-context --oauth
node scripts/stage.mjs ../kiro-context --read-only
node scripts/stage.mjs ../kiro-context --oauth --read-only
```

Import the new folder in Kiro or run `kiro-cli powers install ../kiro-context`. For OAuth, complete the browser sign-in. Omit both flags to make a clean copy of the default Power.

Read-only mode removes the five tools that manage jobs, replay deliveries, interact with pages or send feedback. Reads can still consume credits and return account information. Permissions also depend on your key and plan.

Tool arguments go to Context.dev. Keep secrets and private code local. The Power asks the agent to get explicit approval before changes. Use restricted credentials and Kiro permissions to enforce boundaries. [Read the data handling notes](SECURITY.md).

## Troubleshooting

Run `node scripts/doctor.mjs` from the source checkout to check local configuration. Add `--online` to check the hosted sign-in challenge without sending a key or using credits.

| Symptom | Check |
| --- | --- |
| No tools appear | Mention Context.dev in a new chat. Check the environment of the process launching Kiro and its [variable approval settings](https://kiro.dev/docs/mcp/configuration/). |
| Only search and scrape appear | Check for an older manual connection. The bundled URL requests the full profile. |
| Missing saved profiles | OAuth omits saved profiles. Choose a private key connection. |
| Usage exceeded | Check the dashboard before retrying. Keep the request ID for support. |

Remove the Power from the IDE panel or run `kiro-cli powers uninstall context-dev`.

## Privacy and support

Read the [Context.dev Privacy Policy](https://www.context.dev/privacy) to learn how Context.dev handles MCP requests.

For help with this Power, email [hi@context.dev](mailto:hi@context.dev) or [contact support](https://www.context.dev/contact). Include your Kiro version and a redacted example. Leave out API keys, cookies and private page contents.

[Developer checks](CONTRIBUTING.md) · [Kiro integration](https://docs.context.dev/integrations/kiro) · [MIT license](LICENSE)
