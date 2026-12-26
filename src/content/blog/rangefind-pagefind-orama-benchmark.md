---
title: "Rangefind, Pagefind and Orama on 51 French title searches"
description: "What changed when I scored the top five results instead of the first one, and why I kept the individual queries."
publishDate: "2026-12-26"
lang: en
translationKey: "rangefind-06-benchmarks"
tags: [technology, case-study]
---

Search for “Puy de Dôme” in my [raw benchmark results](https://github.com/xjodoin/rangefind/blob/v1.6.0/bench/site/results.json). Pagefind returned article 2320 first and the intended article, 7760, second. For a search box with five suggestions, that’s useful. For an agent that opens the first hit automatically, it’s a miss.

## One experiment, two definitions of success

I used 10,000 French Wikipedia titles with the first 512 characters of each article. A seeded sample selected 51 titles. I stripped punctuation and kept accents. The original article ID was the target.

| Engine | First | Top five | Median cold |
| --- | ---: | ---: | ---: |
| Rangefind 1.6 candidate | 51 | 51 | 9.6 ms |
| Pagefind 1.6.0 | 49 | 50 | 85.4 ms |
| Orama 3.1.18 | 19 | 28 | 307.1 ms |

The candidate still carried a 1.5.0 package label during measurement. I wrote Rangefind, and I chose the workload. These are useful reasons to inspect the individual queries before drawing conclusions.

## What the stopwatch includes

Each trial opened a fresh Chrome context on an Apple M4 Pro. The clock included loading the engine and opening the index. Orama loaded a serialized JSON database. Pagefind fetched result data. Rangefind read byte ranges. The local server used no HTTP compression and introduced no internet round trip.

That makes the comparison sensitive to delivery format. On a real connection I would repeat it with production caching, compression and network latency.

## Change the test before choosing a library

Try five queries that never appear in a page title. Add a spelling error, a question and a short product code. Label useful results by hand. Those queries measure something my exact-title benchmark leaves open. The [method and reproduction steps](https://rangefind.dev/docs/benchmarks/) include the corpus fingerprint. The original extract is not bundled.

[Try Rangefind on this site](/projects/rangefind/)
