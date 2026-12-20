# Credentials and data

The Power connects to `https://mcp.context.dev/mcp` over Streamable HTTP. The default configuration references `CONTEXT_API_KEY` in a bearer header. Enter secrets through a trusted environment or use the OAuth profile. Never put a key in an issue, example, URL or prompt.

Kiro sends arguments for selected tool calls to Context.dev. These may include search terms, target URLs, extraction instructions and job identifiers. Account reads can reveal usage, request metadata and saved profile descriptions. Review the proposed inputs before sending them.

The Power ships no local MCP process, lifecycle hooks or automatic approvals. Its guidance asks for explicit approval before writes. For enforced restrictions, choose a read-only profile and limit the credential's permissions. A read-only connection can still consume credits.

If you suspect a leaked credential, revoke it in the [dashboard](https://context.dev/dashboard/api-keys), replace it in the environment launching Kiro and restart the client. Review recent account activity.

Report security issues privately to [Context.dev](mailto:hello@context.dev). Include the Power version, Kiro version and a minimal reproduction with synthetic data. Omit secrets, session cookies and private page contents.
