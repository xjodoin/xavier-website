---
title: "When does a browser search engine need WebAssembly?"
description: "Run two searches on this site and watch the compact JavaScript reader hand a query to Rust."
publishDate: "2026-12-26"
lang: en
translationKey: "rangefind-08-wasm"
tags: [technology]
---

If you open the Network panel and filter for `.wasm`, you may see nothing when you search this site. Here’s how to see both execution paths for yourself.

## Try two queries in a fresh tab

Open the [live search demo](/projects/rangefind/), disable the browser cache in developer tools and search for `MCP`. On a compatible browser the compact reader looks up a known term and retrieves the matching pages. Look for the manifest, term files and partial responses for document records.

Now enter `zzzzqqqqxyxyz`. It’s deliberately absent from the vocabulary. The compact reader hands the query to the full engine, which can try typo recovery. Look for `rangefind_wasm.wasm` and an empty result list. Browsers without the compact reader’s required APIs can take the full path on the first query.

## Why load a second implementation?

A site visitor may only make one search. The compact path can satisfy that request without paying for the whole module. Rust handles the broader query language, including features I also use from native applications. The loader decides which path can answer a request.

There is a maintenance cost. If a filter removes every match, does each reader agree on whether to try a spelling correction? A test that checks only the first result of a successful query will never catch that difference.

## What I compare

I record the ordered document IDs, total and empty-result behaviour for the same query on both paths. Then I compare cold and repeat transfers separately. A fast repeat search can conceal a large first download.

The [browser bindings](https://github.com/xjodoin/rangefind/blob/v1.7.1/rust/rangefind/js/rangefind_wasm.mjs) show where the compact reader delegates to the full engine.

[Try Rangefind on this site](/projects/rangefind/)
