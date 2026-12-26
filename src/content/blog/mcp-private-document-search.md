---
title: "How an AI agent can search private documents through MCP"
description: "A practical test with a fictional returns policy, a named Rangefind index and a question the agent should decline to answer."
publishDate: "2026-12-26"
lang: en
translationKey: "rangefind-02-mcp"
tags: [ai, privacy, technology]
---

“Can we take back a custom order after 45 days?” An agent can produce a convincing answer from a standard returns policy even when that document says nothing about custom orders. I test for that mistake before connecting a customer inbox.

## Give the agent a small, verifiable source

For a trial, imagine two documents. One allows returns on standard items within 30 days. The other says custom orders require written approval. Give each a stable URL, a revision date and an owner. Index the passages people are allowed to read and include the relevant excerpt in each result.

With a compatible local index, register it under one name in the [Rangefind MCP server](https://rangefind.dev/docs/cli-mcp/).

```sh
npx rangefind-mcp@0.4.0 --index policies=./private/policies
```

The client can call `rangefind_info` for `policies`, then send this input to `rangefind_search`.

```json
{"index":"policies","q":"custom orders","size":3}
```

## Score the answer and the source separately

I would expect the agent to quote the approval requirement, link to that passage and flag the missing deadline. A confident “yes” or “no” fails. Then remove the custom-order document and repeat. The answer should now acknowledge that the source is missing.

If the right passage never arrived, I investigate the index or query. If it arrived and the agent still invented a deadline, I investigate the answer step.

## Decide who can see each index

A registered name restricts which index a tool can open. Everyone who can use that tool may still retrieve material from it. I separate audiences, enforce access before calling the tool and check where the model receives its excerpts. A local index alone cannot keep the rest of the workflow local.

For a pilot, I start with [read-only agents](/services/ai-agents/) and leave refunds and outgoing messages to a person.

[Try Rangefind on this site](/projects/rangefind/)
