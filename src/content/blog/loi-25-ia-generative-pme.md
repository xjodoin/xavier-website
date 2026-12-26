---
title: "Loi 25 et IA générative en PME • 9 points à vérifier"
description: "Peut-on utiliser ChatGPT avec des données clients? Un exemple de demande de retour et neuf vérifications pour protéger les renseignements personnels au Québec."
publishDate: "2026-11-05"
updatedDate: "2026-12-26"
lang: fr
translationKey: "law-25-generative-ai"
tags:
  - ai
  - privacy
  - business
---

**Peut-on utiliser ChatGPT pour répondre à un client?** Commencez par isoler la question qui ne nécessite aucun renseignement personnel. Si la tâche exige l’accès au dossier client, examinez d’abord le but de cet accès, les permissions et le lieu de traitement des données avec la personne responsable de la protection des renseignements personnels.

**Exemple.** Une cliente joint sa facture et demande si elle peut retourner un produit encore emballé après 15 jours. Donnez à l’assistant la politique de retour publique et la question générale. Gardez la facture, le nom et le numéro de commande dans votre système. Un membre de l’équipe vérifie la date d’achat et les exceptions avant de répondre.

> **Vous souhaitez examiner un cas semblable?** Je suis Xavier Jodoin, consultant IA indépendant à Montréal. [Découvrez comment je cartographie les flux de données de votre PME](/fr/services/consultation-ia/) ou [demandez un appel gratuit de 30 minutes](mailto:hello@xavierjodoin.com).

Ce guide fournit de l’information générale. Pour un avis adapté à votre situation, consultez un avocat ou la Commission d’accès à l’information du Québec (CAI).

## La Loi 25 en bref

La [loi québécoise sur la protection des renseignements personnels dans le secteur privé](https://www.legisquebec.gouv.qc.ca/fr/document/lc/P-39.1), modifiée par la Loi 25, s’applique généralement lorsqu’une entreprise traite des renseignements qui permettent d’identifier une personne directement ou indirectement. Pensez à vérifier les requêtes, les pièces jointes et les journaux. Les articles 3.3, 12.1 et 17 portent sur les projets informatiques, les décisions automatisées et les communications hors Québec.

## Les cinq obligations qui touchent directement l'IA

### 1. Un responsable de la protection des renseignements personnels

Chaque entreprise doit avoir une personne responsable. Par défaut, c'est la personne ayant la plus haute autorité (souvent le président ou la présidente), qui peut déléguer ce rôle par écrit. Son titre et ses coordonnées doivent être publiés sur le site Web de l'entreprise. C'est cette personne qui devrait approuver l'usage d'outils d'IA avec des renseignements personnels.

### 2. L'évaluation des facteurs relatifs à la vie privée (EFVP)

La loi exige une EFVP pour tout projet d'acquisition, de développement ou de refonte d'un système d'information qui implique des renseignements personnels. Brancher un agent IA sur votre CRM ou votre boîte de courriel en est un bon exemple. L'EFVP n'a pas besoin d'être un document de 80 pages : pour une PME, c'est une analyse proportionnée qui répond à quelques questions clés (quelles données, pour quel usage, où elles vont, quels risques, quelles mesures).

### 3. La communication à l'extérieur du Québec

Avant de communiquer des renseignements personnels hors Québec, réalisez une EFVP. Tenez compte de la sensibilité des renseignements, du but de la communication, des garanties contractuelles et du régime juridique applicable à destination. L’évaluation doit établir que la protection sera adéquate. Une entente écrite doit tenir compte des résultats et des mesures convenues pour atténuer les risques.

### 4. Les décisions fondées exclusivement sur un traitement automatisé

Si une décision concernant une personne est prise *exclusivement* par un système automatisé (par exemple, refuser automatiquement une demande de crédit ou trier des candidatures sans regard humain), l'entreprise doit en **informer la personne**. Sur demande, elle doit aussi lui expliquer les renseignements utilisés, les raisons et les principaux facteurs de la décision, et lui permettre de présenter ses observations à un membre du personnel en mesure de réviser la décision.

C'est une raison de plus pour garder une **approbation humaine** dans vos agents IA : une décision révisée par une personne n'est pas une décision « exclusivement automatisée ».

### 5. La transparence et le consentement

Vous devez informer les personnes de la façon dont leurs renseignements sont utilisés, notamment par une politique de confidentialité publiée en termes simples sur votre site, et obtenir un consentement valable quand la loi l'exige. Les témoins (*cookies*) et autres technologies de suivi sur un site Web en font partie.

## Que faire en cas d’incident?

Tenez un registre des incidents de confidentialité. Si un incident présente un risque de préjudice sérieux, avisez rapidement la CAI et les personnes concernées conformément aux articles 3.5 à 3.8 de la loi.

## Les bonnes pratiques avec ChatGPT, Copilot et compagnie

- **Utiliser des comptes d'entreprise, pas des comptes personnels.** Les offres « entreprise » ou « équipe » des principaux fournisseurs prévoient généralement que vos données ne servent pas à entraîner leurs modèles, et offrent des contrôles d'administration. Vérifiez les conditions de votre fournisseur.
- **Limiter les données.** Même sans nom, une combinaison de détails peut permettre d’identifier quelqu’un. Faites vos premiers essais avec des exemples fictifs.

- **Adopter une politique d'utilisation interne.** Une page suffit : quels outils sont approuvés, quelles données sont interdites, qui contacter en cas de doute.
- **Choisir l'endroit où les données sont traitées.** Plusieurs fournisseurs offrent maintenant des régions infonuagiques au Canada. Pour les données les plus sensibles, des modèles qui roulent localement, dans vos propres locaux, sont aussi une option réaliste.
- **Journaliser.** Pour un agent IA, chaque action doit être consignée : ce qu'il a lu, ce qu'il a produit, qui a approuvé.

## Liste de vérification pour un projet d'IA

Avant de brancher un outil d'IA sur des renseignements personnels, assurez-vous de pouvoir répondre oui à ces questions :

1. Le responsable de la protection des renseignements personnels est désigné et ses coordonnées sont publiées.
2. Nous savons exactement quels renseignements personnels l'outil va traiter, et pourquoi.
3. Nous savons où ces données seront traitées et stockées (Québec, Canada, ailleurs).
4. Si elles sortent du Québec, nous avons évalué que la protection y est adéquate et nous avons un contrat qui l'encadre.
5. Le fournisseur n'utilise pas nos données pour entraîner ses modèles, ou nous l'avons accepté en connaissance de cause.
6. Une personne révise les décisions qui ont un impact important sur un client ou un employé.
7. Les actions de l'outil sont journalisées.
8. Notre politique de confidentialité mentionne cet usage.
9. Notre équipe connaît la politique d'utilisation interne de l'IA.

## Commencer par une question fréquente

Choisissez une question qui revient souvent. Distinguez les faits dont l’assistant a besoin de ceux que votre équipe peut vérifier séparément. Revoyez cette liste avec la personne responsable de la protection des renseignements personnels avant de brancher une boîte de courriel.
