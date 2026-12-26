---
title: "Replacing Google Maps place search with OpenStreetMap, one field at a time"
description: "How I would evaluate address autocomplete for a Québec delivery form before switching providers."
publishDate: "2026-12-26"
lang: en
translationKey: "rangefind-03-maps"
tags: [business, technology]
---

A delivery form has a deceptively simple job. A customer types half an address, picks a suggestion and expects a driver to arrive at the right door. A pin in the correct municipality can still put a truck on the wrong street.

## Start with the field that costs you the most

Separate autocomplete, address lookup, map display and routing in your usage report. Replacing one field may remove a large share of requests while the existing map and directions stay in place. Check the terms for the specific data and display combination before mixing providers.

My [interactive geocoding example](https://rangefind.dev/google-geocoding-api-alternative/) looks up a street address in Sainte-Thérèse and searches around the resulting coordinates. Look at the result type. A point estimated along a street deserves a different confirmation step from an exact entrance.

## Build a regional acceptance test

I would assemble 50 public destinations across the actual delivery area. Include a rural road, a street with an accent, repeated street names in neighbouring towns and a building with multiple entrances. Keep unit numbers in a separate field throughout.

For each destination, record whether the right address appears in the first five suggestions, the distance to the verified entrance and the time until the first usable suggestion. Count a confidently wrong municipality separately from a missing result. A missing result prompts correction. A plausible wrong answer can send a driver out of town.

## Price the exception path

At 1,000 orders, even a hypothetical 2% manual correction rate means 20 calls. Add that labour to storage, traffic and index refresh costs. Keep a manual address option and compare completed deliveries before expanding the rollout.

Try the [map](https://rangefind.dev/map/) with data from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright). My [workflow consulting](/services/ai-consulting/) starts with the same question about the cost of exceptions.

[Try Rangefind on this site](/projects/rangefind/)
