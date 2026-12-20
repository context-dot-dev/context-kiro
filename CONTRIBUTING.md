# Working on the Power

Use Node.js 22 or newer. No npm install is needed here.

```sh
node --test scripts/power.test.mjs
node scripts/doctor.mjs
```

The first command checks the four connection variants, internal links, packaged files and tool guidance. The second checks the source checkout and the launching shell. Optionally add `--online` to verify the public OAuth challenge. It sends no API key and runs no tools.

## Test a server change

Use a trusted local checkout of [Context MCP](https://github.com/context-dot-dev/mcp) with dependencies installed and a current build. Pass its root to the catalog check.

```sh
node scripts/catalog.mjs ../mcp
```

This runs discovery in memory with temporary credentials, checks read-only and saved-profile boundaries, and validates the field guide examples against tool input schemas. No account actions run.

## Test the user experience

Stage into a new directory and import it through the Powers panel or `kiro-cli powers install`. In a fresh session, mention Context.dev and ask for usage. Verify a cited read from https://example.org/ if you have permission to spend credits. Ask for a monitor draft and check that the agent stops before submitting it.

Keep prompts free of customer information. Include the Kiro version and authentication mode in bug reports. Use [private reporting](SECURITY.md) for sensitive issues.
