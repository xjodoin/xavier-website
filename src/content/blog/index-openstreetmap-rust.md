---
title: "Indexer OpenStreetMap en Rust avec des fichiers régionaux"
description: "Pourquoi diviser un index du Québec en quatre valait la peine même si le premier traitement prenait deux secondes de plus."
publishDate: "2026-12-26"
lang: fr
translationKey: "rangefind-04-shards"
tags: [technology, case-study]
---

Dans un [essai de Rangefind sur 6,1 millions de lieux au Québec](https://rangefind.dev/docs/sharded-indexes/), la création d’un index unique prenait 421 secondes. Celle de quatre index régionaux, calcul des statistiques communes compris, prenait 423 secondes. Le gain se manifeste après cette première étape.

## Que se passe-t-il près d’une frontière?

Imaginez une recherche de pharmacie à Gatineau. En limitant la recherche au Québec parce que le point de départ s’y trouve, je risque d’écarter une pharmacie plus proche à Ottawa. Pour une recherche par rayon, le lecteur compare la zone demandée aux limites de chaque région. Il conserve toutes celles qui pourraient contenir un résultat.

Le classement du texte pose un autre problème. Un mot fréquent dans une région peut être rare chez sa voisine. Si chaque région calcule son propre poids, les scores deviennent difficiles à comparer. Pour les rendre comparables, je partage les statistiques de fréquence et de longueur des champs entre les index.

## Repérer les changements depuis hier

Le [code de comparaison en Rust](https://github.com/xjodoin/rangefind/blob/v1.7.1/rust/indexer/src/delta.rs) lit les fichiers, compressés ou non, ligne par ligne. Il garde des empreintes pour identifier les ajouts, les changements et les suppressions. La lecture progressive limite la taille du tampon. La table de correspondance, elle, grossit avec le nombre d’identifiants.

Pour tester une mise à jour, je partirais d’un commerce, je changerais son nom, puis je le supprimerais. Il faut chercher les deux noms à chaque étape. Compter les ajouts ne suffit pas pour détecter une fiche périmée.

## Quel outil choisir?

Le petit constructeur JSONL de ce site garde les documents en mémoire. Le traitement régional utilise une chaîne distincte. Vérifiez la [couverture](https://osm.rangefind.dev/) et essayez la [carte](https://rangefind.dev/map/) à une frontière que vous connaissez.

Données [© contributeurs d’OpenStreetMap](https://www.openstreetmap.org/copyright).

[Essayer Rangefind sur ce site](/fr/projets/rangefind/)
