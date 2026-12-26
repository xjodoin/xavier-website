---
title: "Why zero-codegen JPA fits AI coding agents: TorpedoQuery 3 vs Criteria API"
description: "Comparing eight dynamic JPA query tasks on Hibernate ORM 7.4 for code size, stringly-typed risk, runtime speed, and what I changed in TorpedoQuery 3 for AI agents."
publishDate: "2026-12-26"
lang: en
translationKey: "torpedoquery-01-ai-agents"
tags: [ai, technology, case-study]
---

When an AI coding agent writes a dynamic JPA query, two failure modes show up constantly. With Querydsl or JPA Criteria metamodels, it hallucinates generated `QBook` or `Book_` classes before annotation processing runs. With untyped Criteria API, it writes verbose boilerplate full of string field names like `"lastFour"` and `"author"`.

I created and maintain [TorpedoQuery](/torpedoquery/), a zero-code-generation JPQL/HQL query builder originally started in 2011. After modernizing it to **Java 17+**, **Jakarta Persistence 3.2**, **Hibernate ORM 7.4**, and **Spring Data JPA 4.2**, I wanted to measure how it compares to the standard JPA Criteria API on real dynamic queries — and fix the exact traps that trip up coding agents.

## Eight dynamic query tasks side by side

[`TorpedoVsCriteriaComparisonTest`](https://github.com/xjodoin/torpedoquery/blob/master/torpedoquery-core/src/test/java/org/torpedoquery/jpa/it/TorpedoVsCriteriaComparisonTest.java) runs eight queries with both `Torpedo.query(...)` and the JPA Criteria API against the same Hibernate 7.4.18.Final + H2 2.6.260 dataset with `hibernate.jpa.compliance.query=true`, asserting identical results on every task.

I counted non-blank lines and stripped characters between the `BEGIN` and `END` markers in that test file:

| Task | Torpedo LOC | Criteria LOC | Torpedo chars | Criteria chars | Ratio |
| --- | ---: | ---: | ---: | ---: | ---: |
| Filter + sort (`ilike`) | 5 | 7 | 173 | 316 | 1.83× |
| Optional multi-filter search | 8 | 20 | 366 | 756 | 2.07× |
| Inner join + `record` DTO | 6 | 8 | 268 | 468 | 1.75× |
| Fetch join (avoid N+1) | 5 | 6 | 149 | 279 | 1.87× |
| Group by + having + count | 6 | 10 | 227 | 456 | 2.01× |
| Correlated `EXISTS` subquery | 9 | 12 | 278 | 495 | 1.78× |
| Polymorphic `TREAT` | 5 | 7 | 211 | 353 | 1.67× |
| `CASE WHEN` expression | 6 | 9 | 230 | 398 | 1.73× |
| **Total** | **50** | **79** | **1,902** | **3,521** | **1.85×** |

Across those eight queries, TorpedoQuery used **36.7% fewer lines** and **46.0% fewer characters**, with zero annotation processors and zero stringly-typed property names.

For an honest caveat: I wrote TorpedoQuery and designed those eight tasks. This measures code size and runtime rather than a blind multi-model LLM accuracy benchmark. If your project writes heavy vendor-specific SQL, jOOQ is still the stronger tool; for static lookups, Spring Data derived methods are already simpler.

## End-to-end speed on Hibernate 7

In [the JMH suite](https://github.com/xjodoin/torpedoquery/blob/master/BENCHMARKS.md) (Apple M4 Pro, Temurin JDK 21.0.13, Hibernate 7.4.18.Final, H2 2.6.260, JMH 1.37 `-prof gc`), building and executing a joined, filtered query returning 20 rows was faster with TorpedoQuery than with JPA Criteria:

| Variant | Latency | Allocation |
| --- | ---: | ---: |
| `Torpedo` static DSL | `4.10 ± 1.01 us/op` | `12,403 B/op` |
| `Torpedo.query(...)` session | `4.44 ± 0.84 us/op` | `12,611 B/op` |
| JPA Criteria API | `9.47 ± 1.11 us/op` | `29,169 B/op` |

That is **2.1–2.3× faster with 57% fewer allocations** because TorpedoQuery emits clean JPQL strings that hit Hibernate's `QueryInterpretationCache` directly, whereas Criteria constructs and interprets an SQM AST on every execution. Proxy creation itself dropped from `198.05 ± 79.73 ns/op` (`1,032 B/op`) to `89.68 ± 10.86 ns/op` (`360 B/op`) after switching to a lock-free `ClassValue` cache and `MethodHandle` constructor fast path.

## What I changed specifically for AI coding agents

Years of pretraining data still contain TorpedoQuery 2.x examples (`javax.persistence`, `dyn(new Dto(...))`, bare `ThreadLocal` calls). To make first-shot generation reliable:

1. **LLM-native docs & Agent Skill:** published [`/torpedoquery/llms.txt`](/torpedoquery/llms.txt), [`/torpedoquery/llms-full.txt`](/torpedoquery/llms-full.txt), an [AI Agents & 2.x Migration guide](/torpedoquery/ai-agents/), `META-INF/llms.txt` inside the JAR (`3.0.2+`), and an installable skill (`npx skills add xjodoin/torpedoquery`).
2. **Self-contained scoped sessions:** `Torpedo.query(Entity.class, (s, root) -> ...)` now carries `subquery`, `exists`, `notExists`, `joinMap`, `path`, `stringPath`, `when`, `ifPresent`, and `not` directly on `s`, so agents don't mix static and scoped calls.
3. **Inline expression safety:** fixed `ParameterQueryHandler` and `CaseWhenBuilder` so inline `filter(...)` and `caseWhen(...)` inside `select(...)` never swallow unrelated pending getters.
4. **Self-healing exceptions:** errors like `from(finalClass)` or `Unsupported parameter: null` now explain both what failed and the exact fix (such as `kotlin-jpa`, `path(...)`/`stringPath(...)`, or `.isNull()`).
5. **Fast DB-free verification:** agents can assert `query.getQuery()`, `query.getParameters()`, and `query.toDebugString()` in milliseconds without spinning up Hibernate or a database.

[Read the TorpedoQuery 3 docs](/torpedoquery/) · [View the `llms.txt` index](/torpedoquery/llms.txt)
