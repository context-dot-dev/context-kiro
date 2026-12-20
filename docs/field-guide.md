# Three ways to try Context.dev in Kiro

[Back to the Power](../README.md) · [All seven skills](../README.md#toolbox)

## The upgrade check

**Question** — Will our runtime still receive security fixes on launch day?

Start with local evidence. A `.nvmrc` describes one development environment. A Docker base image or deployment manifest may pin a different version. Ask Kiro to report the filename and version at each place it finds a pin.

Then use `search` to find the publisher's release schedule. Read it with `scrape` if the excerpt omits a date. Send only the public runtime name and version. Keep the source files local.

> Check the runtime used by CI and deployment. Give me one row per environment with file, version, support end date, and the official source. Mark unknowns. Don't change dependencies.

**Good result** — Each recommendation connects a real version in the repo with a date in the publisher's schedule. A missing deployment file stays an open question.

## The pricing check

**Question** — Does a free plan fit a small project?

Use one `scrape` call for known pages. This example requests visible text without paid schema extraction.

```json
{
  "urls": ["https://vercel.com/pricing", "https://www.netlify.com/pricing/"],
  "formats": ["markdown"],
  "focus": "Free plan limits, units, eligibility, and reset period"
}
```

> Keep the source's original metric and unit. Put requests, compute time, bandwidth and credits on separate rows. Include the source link and the access date. Flag terms that cannot be compared directly.

**Good result** — The CSV distinguishes an unlisted limit from zero. If one page fails, the other page's rows remain usable. Avoid repeating a successful fetch.

## The changelog watch

**Question** — Can we find out when support dates change without polling by hand?

Use `monitor` to inspect limits and existing watches. Ask Kiro for a draft first. An example proposal for `manage_monitor` follows. This is a preview, and running it can incur recurring charges.

```json
{
  "action": "create",
  "name": "Node.js release schedule",
  "target": {
    "type": "page",
    "url": "https://nodejs.org/en/about/previous-releases"
  },
  "every": "1d"
}
```

A page monitor may detect unrelated edits. Ask for a narrower selector after inspecting the page if you only need the status table. Approve the exact target, frequency and any destination before creation. Keep the returned monitor ID.

**Good result** — The agent stops at the proposal when you ask for a draft. After an approved creation, use the ID to check runs and changes. To stop future checks, ask to pause that specific monitor and verify its status.
