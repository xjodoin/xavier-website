---
title: "How I built a search engine from static files"
description: "Follow a search for MCP through this Astro site, from a Rust build to the byte ranges your browser reads."
publishDate: "2026-12-26"
lang: en
translationKey: "rangefind-01-static"
tags: [technology, case-study]
---

Open the Network panel before you search this site for `MCP`. You can see the index files arrive, but you won’t find a request to a search endpoint carrying those three letters. That small detail changes how I deploy the whole site.

## What I can decide at build time

I already know every public URL when Astro finishes rendering. I use the sitemap as an allowlist and verify the canonical URL and robots metadata on each page. I extract the heading and main text, leaving out navigation, scripts and the search form. Otherwise every article might match a phrase that only appears in the footer.

The Rust builder creates a list of matching documents for each term. I keep the URL and title in the result payload. The browser can link you to a page without downloading its entire text.

## Follow one result

The compact reader starts from a manifest and fetches the term data it needs. For a matching document, it reads a 48-byte pointer that gives it the pack number, offset, length and checksum. It asks for that range of the pack, verifies the bytes and decompresses the record.

A successful partial response has HTTP status `206`. That alone isn’t enough. While building this demo I got 206 responses and an empty results list. The preview server had marked a slice as a complete gzip response. Chrome tried to decode it before Rangefind could read it. Serving the bytes unchanged fixed the query.

## When would I choose another design?

A catalogue published every night fits this model. A dispatch board with trucks moving every minute needs a live source of location data. I would use the index to find a depot and query the dispatch system for the nearest available truck.

The [hosting guide](https://rangefind.dev/docs/hosting/) covers caching and range support. The [builder](https://github.com/xjodoin/rangefind/tree/v1.7.1/rust/builder) documents the input format.

[Try Rangefind on this site](/projects/rangefind/)
