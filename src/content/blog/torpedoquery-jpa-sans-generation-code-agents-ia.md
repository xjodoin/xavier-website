---
title: "Pourquoi une API JPA sans génération de code avantage les agents IA : TorpedoQuery 3 vs Criteria API"
description: "Comparaison de huit requêtes JPA dynamiques sous Hibernate ORM 7.4 : taille du code, risques liés aux chaînes de caractères, vitesse d’exécution et améliorations de TorpedoQuery 3 pour les agents IA."
publishDate: "2026-12-26"
lang: fr
translationKey: "torpedoquery-01-ai-agents"
tags: [ai, technology, case-study]
---

Lorsqu’un agent de code IA écrit une requête JPA dynamique, deux échecs reviennent sans cesse. Avec Querydsl ou les métamodèles JPA Criteria, il invente des classes `QBook` ou `Book_` avant même que le processeur d’annotations soit exécuté. Avec l’API Criteria non typée, il produit du code verbeux rempli de noms de champs en chaînes de caractères comme `"lastFour"` et `"author"`.

J’ai créé et je maintiens [TorpedoQuery](/torpedoquery/), un générateur de requêtes JPQL/HQL sans génération de code lancé en 2011. Après l’avoir modernisé vers **Java 17+**, **Jakarta Persistence 3.2**, **Hibernate ORM 7.4** et **Spring Data JPA 4.2**, j’ai voulu le mesurer face à l’API JPA Criteria sur des requêtes dynamiques concrètes — et éliminer les pièges qui font trébucher les agents IA.

## Huit requêtes dynamiques côte à côte

[`TorpedoVsCriteriaComparisonTest`](https://github.com/xjodoin/torpedoquery/blob/master/torpedoquery-core/src/test/java/org/torpedoquery/jpa/it/TorpedoVsCriteriaComparisonTest.java) exécute huit requêtes avec `Torpedo.query(...)` et avec l’API JPA Criteria sur le même jeu de données Hibernate 7.4.18.Final + H2 2.6.260 (`hibernate.jpa.compliance.query=true`), en vérifiant des résultats identiques à chaque test.

J’ai compté les lignes non vides et les caractères (sans l’indentation) entre les balises `BEGIN` et `END` du fichier de test :

| Tâche | Lignes Torpedo | Lignes Criteria | Car. Torpedo | Car. Criteria | Ratio |
| --- | ---: | ---: | ---: | ---: | ---: |
| Filtre + tri (`ilike`) | 5 | 7 | 173 | 316 | 1,83× |
| Recherche multifiltre optionnelle | 8 | 20 | 366 | 756 | 2,07× |
| Jointure interne + DTO `record` | 6 | 8 | 268 | 468 | 1,75× |
| Jointure `fetch` (éviter N+1) | 5 | 6 | 149 | 279 | 1,87× |
| `GROUP BY` + `HAVING` + `count` | 6 | 10 | 227 | 456 | 2,01× |
| Sous-requête `EXISTS` corrélée | 9 | 12 | 278 | 495 | 1,78× |
| `TREAT` polymorphique | 5 | 7 | 211 | 353 | 1,67× |
| Expression `CASE WHEN` | 6 | 9 | 230 | 398 | 1,73× |
| **Total** | **50** | **79** | **1 902** | **3 521** | **1,85×** |

Sur ces huit requêtes, TorpedoQuery utilise **36,7 % moins de lignes** et **46,0 % moins de caractères**, sans processeur d’annotations ni noms de propriétés en chaînes de caractères.

Transparence oblige : j’ai écrit TorpedoQuery et choisi ces huit tâches. Ce test mesure la taille du code et le temps d’exécution, pas un banc d’essai à l’aveugle sur plusieurs LLM. Si votre projet repose sur du SQL complexe propre à un SGBD, jOOQ demeure la référence; pour des recherches statiques simples, les méthodes dérivées de Spring Data suffisent.

## Vitesse bout en bout sous Hibernate 7

Dans [la suite JMH](https://github.com/xjodoin/torpedoquery/blob/master/BENCHMARKS.md) (Apple M4 Pro, Temurin JDK 21.0.13, Hibernate 7.4.18.Final, H2 2.6.260, JMH 1.37 `-prof gc`), construire et exécuter une requête jointe et filtrée retournant 20 lignes s’est avéré plus rapide avec TorpedoQuery qu’avec JPA Criteria :

| Variante | Latence | Allocation |
| --- | ---: | ---: |
| DSL statique `Torpedo` | `4.10 ± 1.01 us/op` | `12 403 B/op` |
| Session `Torpedo.query(...)` | `4.44 ± 0.84 us/op` | `12 611 B/op` |
| JPA Criteria API | `9.47 ± 1.11 us/op` | `29 169 B/op` |

C’est **2,1 à 2,3× plus rapide avec 57 % moins d’allocations**, car TorpedoQuery génère des chaînes JPQL propres qui profitent directement du `QueryInterpretationCache` d’Hibernate, alors que Criteria construit et interprète un AST SQM à chaque appel. La création de proxy est passée de `198.05 ± 79.73 ns/op` (`1 032 B/op`) à `89.68 ± 10.86 ns/op` (`360 B/op`) grâce à un cache `ClassValue` sans verrou et un chemin rapide `MethodHandle`.

## Ce que j’ai amélioré pour les agents de code IA

Les données d’entraînement des LLM contiennent encore des exemples TorpedoQuery 2.x (`javax.persistence`, `dyn(new Dto(...))`, appels `ThreadLocal` nus). Pour fiabiliser la génération du premier coup :

1. **Documentation native pour LLM et Skill :** publication de [`/torpedoquery/llms.txt`](/torpedoquery/llms.txt), [`/torpedoquery/llms-full.txt`](/torpedoquery/llms-full.txt), d’un [guide Agents IA et migration 2.x](/torpedoquery/ai-agents/), de `META-INF/llms.txt` dans le JAR (`3.0.2+`) et d’un skill installable (`npx skills add xjodoin/torpedoquery`).
2. **Sessions autonomes :** `Torpedo.query(Entity.class, (s, root) -> ...)` expose désormais `subquery`, `exists`, `notExists`, `joinMap`, `path`, `stringPath`, `when`, `ifPresent` et `not` directement sur `s`, évitant de mélanger appels statiques et appels de session.
3. **Expressions imbriquées sûres :** correction de `ParameterQueryHandler` et `CaseWhenBuilder` afin que `filter(...)` et `caseWhen(...)` en ligne dans `select(...)` ne consomment jamais d’accesseurs en attente.
4. **Exceptions auto-correctrices :** des erreurs comme `from(finalClass)` ou `Unsupported parameter: null` indiquent désormais la cause et le correctif exact (`kotlin-jpa`, `path(...)`/`stringPath(...)` ou `.isNull()`).
5. **Vérification rapide sans base de données :** un agent peut vérifier `query.getQuery()`, `query.getParameters()` et `query.toDebugString()` en quelques millisecondes sans démarrer Hibernate.

[Consulter la documentation TorpedoQuery 3](/torpedoquery/) · [Ouvrir l’index `llms.txt`](/torpedoquery/llms.txt)
