---
title: "Comment j’ai créé un moteur de recherche avec des fichiers statiques"
description: "Suivez une recherche du terme MCP sur mon site Astro, de la construction de l’index en Rust aux octets que lit le navigateur."
publishDate: "2026-12-26"
lang: fr
translationKey: "rangefind-01-static"
tags: [technology, case-study]
---

Ouvrez l’onglet Réseau de votre navigateur avant de chercher `MCP` sur ce site. Les fichiers de l’index arrivent un à un. Vous ne verrez aucune requête à un service de recherche contenant ces trois lettres. Ce détail change la façon dont je déploie le site.

## Ce que je sais au moment de publier

Une fois les pages produites par Astro, je connais toutes les adresses publiques. Je pars du plan du site et je vérifie l’adresse canonique et les directives d’indexation de chaque page. Je garde le titre et le texte principal. J’enlève les menus, les scripts et le formulaire de recherche. Sinon, une expression présente dans le pied de page pourrait faire ressortir tous les articles.

Le programme en Rust dresse la liste des documents associés à chaque terme. Je ne conserve que le titre et l’adresse dans les résultats à afficher. Le navigateur peut ainsi vous proposer une page sans en télécharger tout le texte.

## Suivre un résultat

Le lecteur compact consulte un manifeste, puis récupère les données du terme. Pour retrouver un document, il lit un pointeur de 48 octets qui indique le fichier, la position, la longueur et la somme de contrôle. Il demande cette plage au serveur, vérifie les octets et décompresse la fiche.

Une réponse HTTP `206` indique que le serveur livre une partie du fichier. Pendant mes essais, j’obtenais bien ce code, mais aucun résultat. Le serveur de prévisualisation présentait chaque fragment comme une réponse gzip complète. Chrome tentait alors de le décompresser avant Rangefind. Le problème a disparu dès que le serveur a livré les octets tels quels.

## Et si les données changent souvent?

Un catalogue publié chaque nuit se prête bien à cette méthode. Pour répartir des camions, j’utiliserais l’index pour repérer le dépôt, puis le système de répartition pour savoir quel véhicule est disponible.

Voir le [guide d’hébergement](https://rangefind.dev/docs/hosting/) et le [format d’entrée du constructeur](https://github.com/xjodoin/rangefind/tree/v1.7.1/rust/builder).

[Essayer Rangefind sur ce site](/fr/projets/rangefind/)
