---
title: "Quand faire du RAG sans base de données vectorielle dédiée"
description: "Deux moteurs de recherche à essayer et une méthode pour mesurer la valeur des vecteurs sur vos propres documents."
publishDate: "2026-12-26"
lang: fr
translationKey: "rangefind-05-rag"
tags: [ai, technology]
---

Un technicien cherche « E17 ». Sa collègue demande pourquoi la pompe à eau s’arrête sans cesse. Les deux ont peut-être besoin du même bulletin de service. Le premier connaît le code exact. La seconde décrit le symptôme dans ses mots.

La génération augmentée par la recherche, ou RAG, ajoute une étape avant la rédaction. L’application retrouve des passages pertinents et les fournit au modèle pour étayer sa réponse. On peut évaluer cette étape séparément.

## Deux exemples à essayer

Cherchez MCP sur ce site. L’index s’appuie sur les mots et accorde plus de poids aux titres. Décrivez ensuite une tâche dans le champ principal de [rangefind.dev](https://rangefind.dev/). Cette démo charge aussi un modèle dans le navigateur, transforme la requête en série de nombres et combine deux classements. L’index contient un vecteur de 384 dimensions par page en plus du texte.

Les deux démos s’arrêtent à la recherche. Pour produire une réponse, je récupérerais les passages autorisés, je transmettrais les extraits et leurs adresses au modèle et je demanderais une source pour chaque affirmation importante.

## Un test avant d’acheter une infrastructure

Choisissez dix identifiants précis, dix reformulations et dix questions sans réponse dans vos documents. Annotez le bon passage quand il existe. Comparez les résultats du texte seul et du classement combiné. Comptez les fois où le bon passage se retrouve parmi les trois premiers. Vérifiez si les vecteurs délogent un numéro de pièce exact.

Mesurez ensuite la première visite sur téléphone. Le téléchargement du modèle peut coûter plus cher que toutes les recherches textuelles de cette visite.

## Quand passer à un service dédié?

Le [petit constructeur de Rangefind](https://github.com/xjodoin/rangefind/tree/v1.7.1/rust/builder) produit un index dont le lecteur parcourt les vecteurs. Mesurez le ralentissement à mesure que la collection grandit. Des changements fréquents, un volume élevé ou des droits individuels peuvent justifier un service centralisé. Ce sont des critères que j’examine pour un [projet pilote d’agent IA](/fr/services/agents-ia/).

[Essayer Rangefind sur ce site](/fr/projets/rangefind/)
