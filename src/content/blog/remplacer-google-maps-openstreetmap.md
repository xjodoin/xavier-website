---
title: "Remplacer la recherche Google Maps par OpenStreetMap, un champ à la fois"
description: "Comment j’évaluerais la saisie d’adresses dans un formulaire de livraison au Québec avant de changer de fournisseur."
publishDate: "2026-12-26"
lang: fr
translationKey: "rangefind-03-maps"
tags: [business, technology]
---

Un client tape la moitié de son adresse, choisit une suggestion et s’attend à voir le camion devant la bonne porte. Une épingle dans la bonne municipalité peut quand même envoyer le livreur sur la mauvaise rue.

## Commencer par le champ le plus coûteux

Dans le relevé d’utilisation, séparez la saisie semi-automatique, le géocodage, l’affichage de la carte et les itinéraires. Remplacer un seul champ peut éliminer une bonne partie des requêtes tout en conservant la carte actuelle. Avant de combiner des fournisseurs, vérifiez les conditions associées aux données et à leur affichage.

Ma [démo de géocodage](https://rangefind.dev/google-geocoding-api-alternative/) cherche une adresse à Sainte-Thérèse, puis les adresses voisines du point obtenu. Regardez le type de résultat. Un numéro estimé le long d’une rue mérite une vérification différente d’une entrée précisément localisée.

## Tester le vrai territoire de livraison

Je choisirais 50 lieux publics du territoire desservi. J’inclurais un rang, un nom accentué, deux rues homonymes dans des villes voisines et un immeuble à plusieurs entrées. Le numéro d’appartement reste toujours dans un champ distinct.

Pour chaque lieu, je noterais le rang de la bonne suggestion parmi les cinq premières, la distance jusqu’à l’entrée vérifiée et le délai avant la première suggestion utile. Je compterais séparément les mauvaises municipalités et les recherches sans résultat. Une absence incite à corriger la saisie. Une erreur plausible peut envoyer un camion dans la ville voisine.

## Chiffrer les exceptions

Sur 1 000 commandes, un taux hypothétique de correction de 2 % représente 20 appels. Ajoutez cette main-d’œuvre au stockage, aux transferts et aux mises à jour. Conservez la saisie manuelle et comparez les livraisons réussies avant d’élargir le déploiement.

Essayez la [carte](https://rangefind.dev/map/) avec les données [© contributeurs d’OpenStreetMap](https://www.openstreetmap.org/copyright). J’utilise aussi ce calcul dans mes [mandats de consultation](/fr/services/consultation-ia/).

[Essayer Rangefind sur ce site](/fr/projets/rangefind/)
