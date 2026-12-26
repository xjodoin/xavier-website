---
title: "Comment un agent IA peut consulter des documents privés avec MCP"
description: "Un essai avec une politique de retour fictive, un index Rangefind nommé et une question à laquelle l’agent devrait éviter de répondre par oui ou non."
publishDate: "2026-12-26"
lang: fr
translationKey: "rangefind-02-mcp"
tags: [ai, privacy, technology]
---

« Peut-on reprendre une commande sur mesure après 45 jours? » Un agent peut donner une réponse très convaincante en citant la politique générale, même si elle ne parle jamais des commandes sur mesure. C’est le genre d’erreur que je cherche avant de brancher une boîte de réception.

## Préparer deux documents témoins

Pour cet essai, le premier document autorise le retour d’articles courants dans un délai de 30 jours. Le deuxième exige une autorisation écrite pour les commandes sur mesure. Attribuez à chacun une adresse stable, une date de révision et une personne responsable. Indexez les passages accessibles à l’équipe et incluez l’extrait pertinent dans chaque résultat.

Une fois l’index local prêt, donnez-lui un nom dans le [serveur MCP de Rangefind](https://rangefind.dev/docs/cli-mcp/).

```sh
npx rangefind-mcp@0.4.0 --index policies=./private/policies
```

Le client peut consulter `rangefind_info` pour l’index `policies`, puis fournir ces paramètres à `rangefind_search`.

```json
{"index":"policies","q":"commande sur mesure","size":3}
```

## Vérifier la réponse et sa source séparément

L’agent devrait citer l’exigence d’autorisation, fournir le lien et signaler que le délai reste inconnu. Retirez maintenant le deuxième document. L’agent devrait constater que la règle lui manque.

Si le bon passage n’arrive jamais, j’examine l’index et la requête. S’il arrive et que l’agent invente tout de même un délai, j’examine la rédaction de la réponse.

## Délimiter les accès

Le nom limite le choix de l’index. Toute personne qui a accès à cet outil pourrait quand même en consulter le contenu. Je sépare les groupes, je vérifie les permissions avant l’appel et je regarde où le modèle reçoit les extraits. Un index local ne garantit pas que tout le traitement reste sur place.

Pour un projet pilote, je commence par un [agent en lecture seule](/fr/services/agents-ia/). Une personne garde la main sur les remboursements et les envois.

[Essayer Rangefind sur ce site](/fr/projets/rangefind/)
