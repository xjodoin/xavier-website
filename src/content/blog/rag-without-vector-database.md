---
title: "When I would build RAG without a dedicated vector database"
description: "Compare two working search designs and decide whether embeddings earn their cost on your own documents."
publishDate: "2026-12-26"
lang: en
translationKey: "rangefind-05-rag"
tags: [ai, technology]
---

A technician asks for “E17” and a colleague asks why the water pump keeps stopping. Both may need the same service bulletin. The first query contains a precise identifier. The second describes a symptom in everyday language.

Retrieval-augmented generation (RAG) adds a step before a model writes an answer. The application first retrieves relevant passages and gives them to the model as evidence. You can test the retrieval step independently.

## Two working examples

Search this site for MCP. Its index uses words and weighted titles. Now try describing a task in the main search box on [rangefind.dev](https://rangefind.dev/). That demo also loads a model in the browser, turns the query into a list of numbers and combines two rankings. Its build stores a 384-dimensional vector per page alongside the text index.

Both examples stop at retrieval. To generate an answer I would fetch the authorized passages, pass the excerpts and their source URLs to the model and require a reference for each material claim.

## A test worth doing before buying infrastructure

Pick ten exact identifiers, ten paraphrases and ten questions the documents cannot answer. Mark the correct passage for each answerable question. Run the same set against text search alone and the combined ranking. Count how often the correct passage appears in the first three. Check whether adding vectors displaces a correct part number.

Then measure the first visit on a phone. The model download may cost more than all the text searches that visitor will make.

## When a service earns its place

The [small Rangefind builder](https://github.com/xjodoin/rangefind/tree/v1.7.1/rust/builder) scans its vector collection. As the collection grows, measure the slowdown. Frequent updates, large collections or per-user permissions can justify a server-side retrieval service. I use those constraints to scope an [AI agent pilot](/services/ai-agents/).

[Try Rangefind on this site](/projects/rangefind/)
