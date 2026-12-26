---
title: "Testing bilingual search for a Québec website"
description: "A four-query test for accents, abbreviations and language switching on a French and English website."
publishDate: "2026-12-26"
lang: en
translationKey: "rangefind-07-bilingual"
tags: [technology, business]
---

If a customer types “soumission” and the catalogue says “quote”, removing accents won’t help. On a bilingual site I test spelling, vocabulary and navigation separately. A single number for search quality hides which part needs work.

## Four searches to try

1. Search this site for **Montréal**, then **Montreal**. Both spellings should lead to relevant content. Record where the first useful local page appears.
2. Compare **agents IA** with **AI agents**. Mark the language of the first result. Acronyms change order across languages.
3. Try **MCP**. The same abbreviation appears on both sides, so look for a visible language label before opening a result.
4. Search a bilingual product catalogue for **soumission** and **quote**. Check whether both terms reach the same business action. Add a reviewed synonym or a translated page when there’s a gap.

## Preserve useful differences

In a small [ranking test](https://rangefind.dev/docs/benchmarks/), searching for “café” put the accented page first. Searching for “cafe” reversed the order and kept both results. That is a useful compromise for proper names and keyboards without convenient accents.

## Keep the reader on the same subject

After opening a result here, switch languages. Paired articles share a translation key, which lets me link directly to the equivalent article even when every word in its address differs. The sitemap advertises the same pair.

For a client site I would add a final check. Give a bilingual colleague a task, such as requesting a quote for a specific product. Watch where they switch languages and whether the selected product survives. That last step often tells me more than another ranking adjustment.

I use this sort of test when [reviewing business workflows](/services/ai-consulting/).

[Try Rangefind on this site](/projects/rangefind/)
