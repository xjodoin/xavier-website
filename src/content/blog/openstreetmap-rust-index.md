---
title: "Indexing OpenStreetMap with Rust and regional files"
description: "Why splitting a Québec index into four parts helped even though the initial build took two seconds longer."
publishDate: "2026-12-26"
lang: en
translationKey: "rangefind-04-shards"
tags: [technology, case-study]
---

In a [Rangefind experiment on 6.1 million Québec places](https://rangefind.dev/docs/sharded-indexes/), building one index took 421 seconds. Building four regional indexes, including a pass to collect shared statistics, took 423. The reason I care about those four filesets comes after the first build.

## What happens near a border?

Imagine looking for a pharmacy from Gatineau. If I select only Québec because the starting point falls there, I can miss a closer pharmacy in Ottawa. For a radius search the reader compares the search area with each region’s bounds. A region that could contain a match stays in play.

Text ranking adds a second problem. A word that is common in one region can be unusual next door. Weight it independently on either side and the scores become awkward to compare. Sharing document frequencies and field length statistics across the regional builds gives both sides the same scoring basis.

## Handle yesterday’s data

The [Rust snapshot comparison code](https://github.com/xjodoin/rangefind/blob/v1.7.1/rust/indexer/src/delta.rs) reads lines from plain or compressed input. It keeps fingerprints for comparison and reports additions, changes and deletions. Reading one line at a time limits the space used by the input buffer. The lookup table still scales with the number of identifiers.

A useful release test starts with a shop, changes its name, then removes it. Search for both names after each update. Counting new records alone can miss an old listing that remains visible.

## Which builder should you use?

The small native JSONL builder I use for this website keeps its corpus in memory. The regional production pipeline is separate. To explore the result, check [coverage and freshness](https://osm.rangefind.dev/) and query the [map](https://rangefind.dev/map/) near a boundary you know.

Map data from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright).

[Try Rangefind on this site](/projects/rangefind/)
