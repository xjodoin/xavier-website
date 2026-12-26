---
title: "Quand un moteur de recherche dans le navigateur a-t-il besoin de WebAssembly?"
description: "Deux recherches sur ce site permettent de voir quand le lecteur JavaScript compact passe le relais à Rust."
publishDate: "2026-12-26"
lang: fr
translationKey: "rangefind-08-wasm"
tags: [technology]
---

Si vous filtrez l’onglet Réseau du navigateur avec `.wasm`, vous risquez de ne rien voir lors d’une recherche sur ce site. Voici comment observer les deux modes d’exécution.

## Lancer deux requêtes dans un nouvel onglet

Ouvrez la [démo](/fr/projets/rangefind/), désactivez le cache dans les outils de développement et cherchez `MCP`. Sur un navigateur compatible, le lecteur compact reconnaît ce terme et retrouve les pages correspondantes. Repérez le manifeste, les fichiers de termes et les réponses partielles qui contiennent les fiches.

Tapez maintenant `zzzzqqqqxyxyz`. Ce terme est volontairement absent du vocabulaire. Le lecteur compact transmet la requête au moteur complet, qui peut tenter une correction. Repérez le fichier `rangefind_wasm.wasm` et la liste vide. Si le navigateur ne dispose pas des fonctions requises par le lecteur compact, il peut charger le moteur complet dès la première recherche.

## Pourquoi entretenir deux implémentations?

Une personne de passage ne fera peut-être qu’une recherche. Le lecteur compact peut la satisfaire sans télécharger tout le module. Rust prend en charge un plus grand éventail de requêtes, y compris des fonctions que j’utilise aussi dans les applications natives. Le chargeur choisit le chemin qui convient.

Le coût se voit dans les tests. Si un filtre élimine tous les résultats, les deux lecteurs vont-ils essayer de corriger l’orthographe de la même façon? Un test limité au premier résultat d’une requête réussie laisserait passer cette différence.

## Ce que je compare

Je relève les identifiants dans l’ordre, le total et le comportement en l’absence de résultats pour chaque mode. Je mesure ensuite les transferts à froid et à la deuxième recherche séparément. Une réponse instantanée au deuxième essai peut masquer un gros téléchargement initial.

Le [code du lecteur](https://github.com/xjodoin/rangefind/blob/v1.7.1/rust/rangefind/js/rangefind_wasm.mjs) montre à quel moment il délègue la requête au moteur complet.

[Essayer Rangefind sur ce site](/fr/projets/rangefind/)
