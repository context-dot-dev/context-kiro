---
name: context-site
description: Map public URLs, scope a crawl to a documentation section or inventory pages before extracting data.
---

# Explore a site

For links only, call `map` with a hostname. For example, to find documentation links on a public site use `{"domain":"example.org","include_pattern":"/docs/","limit":20}` with the requested hostname and section. Add `query` only for requested relevance ranking, which costs extra. Use the returned `next_offset` with unchanged filters and limit if needed.

When the user wants text from a section, use `crawl` with the starting URL. Choose the smallest useful page limit and depth. Restrict URL patterns to the requested section and leave subdomains out unless requested. For a few known URLs, call `scrape` directly.

Return a page inventory with source links, titles and the requested findings. Distinguish pages skipped, failed or shortened. Read a shortened page directly if its missing passage matters. For recurring or large asynchronous work, consult context-jobs and confirm scope before submitting.
