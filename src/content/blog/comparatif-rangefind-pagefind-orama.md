---
title: "Rangefind, Pagefind et Orama sur 51 recherches de titres en français"
description: "Ce qui change quand on évalue les cinq premiers résultats plutôt que le premier, et pourquoi je publie les requêtes individuelles."
publishDate: "2026-12-26"
lang: fr
translationKey: "rangefind-06-benchmarks"
tags: [technology, case-study]
---

Cherchez « Puy de Dôme » dans mes [résultats bruts](https://github.com/xjodoin/rangefind/blob/v1.6.0/bench/site/results.json). Pagefind propose d’abord l’article 2320, puis l’article attendu, le 7760. Dans une liste de cinq suggestions, c’est utile. Pour un agent qui ouvre automatiquement le premier lien, c’est un échec.

## Deux façons de compter les réussites

J’ai retenu 10 000 titres de Wikipédia en français avec les 512 premiers caractères de chaque article. Un tirage reproductible a sélectionné 51 titres. J’ai retiré la ponctuation et conservé les accents. La cible était l’identifiant de l’article original.

| Moteur | En tête | Top 5 | Médiane à froid |
| --- | ---: | ---: | ---: |
| Rangefind 1.6 en essai | 51 | 51 | 9,6 ms |
| Pagefind 1.6.0 | 49 | 50 | 85,4 ms |
| Orama 3.1.18 | 19 | 28 | 307,1 ms |

La version candidate portait encore le numéro 1.5.0 lors des mesures. J’ai développé Rangefind et choisi le test. Voilà deux bonnes raisons d’examiner les requêtes avant de tirer des conclusions.

## Ce que mesure le chronomètre

Chaque essai s’exécutait dans un contexte Chrome neuf sur un Apple M4 Pro. Le temps comprend le chargement du moteur et l’ouverture de l’index. Orama chargeait une base sérialisée en JSON. Pagefind récupérait les données des résultats. Rangefind lisait des plages d’octets. Le serveur local éliminait la latence Internet et la compression HTTP.

Le format de livraison pèse donc dans la comparaison. Je referais le test avec le cache, la compression et la connexion du site visé.

## Modifier le test avant de choisir

Essayez cinq expressions absentes des titres. Ajoutez une coquille, une question et un code de produit. Annotez les résultats utiles à la main. La [méthode publiée](https://rangefind.dev/docs/benchmarks/) donne l’empreinte du corpus. L’extrait original est à fournir séparément.

[Essayer Rangefind sur ce site](/fr/projets/rangefind/)
