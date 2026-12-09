---
title: "Case study: building a custom AI model that runs on the phone"
description: "How I built the plant identification models for AI Plant Doctor: model distillation, out-of-distribution rejection, calibrated confidence, mobile export and Gemini fallback."
publishDate: "2026-12-09"
lang: en
translationKey: "custom-on-device-ai-model"
tags:
  - ai
  - case-study
  - technology
---

[AI Plant Doctor](https://theaiplantdoctor.com) identifies plants and diagnoses plant health issues from a single photo. Early on, every photo went to a large general-purpose cloud AI model. That worked well—until growth exposed three practical limits. Here is how I solved them with custom on-device models, and what an SMB can borrow from that architecture.

## When should you move from a general-purpose API to a custom model?

A custom model pays off when **per-request API costs grow faster than the value of each call**, when **latency or offline environments** matter, or when **general models miss domain-specific edge cases** and lack calibrated confidence. Pairing a fast compact model with a large fallback gives you speed, lower cost and reliability.

For AI Plant Doctor, three issues drove the change:

- **Cost per request.** Every photo sent to a frontier model has a unit cost. Multiplied across thousands of users—especially first-time free scans—API spend scaled faster than revenue.
- **Latency and connectivity.** A cloud round-trip takes seconds, and backyard gardens or greenhouses rarely have reliable cell service.
- **Consistency.** General models are strong on average, yet can answer differently on near-identical photos and struggle to say "I don't know."

The solution was not throwing away the large model—it was **pairing** it with a compact, task-specific model running directly on the user's phone.

## The architecture

### 1. Teacher-student distillation

I used **knowledge distillation**: a strong general "teacher" model plus curated public datasets train a much smaller "student" vision model. Within a narrow domain, the student learns to match the teacher's accuracy at a fraction of the compute and memory footprint.

User corrections also feed back into training, **only after independent verification and explicit approval**. Unchecked user labels poison a model just as quickly as verified ones improve it.

### 2. Out-of-distribution rejection ("not a plant")

Show a standard plant classifier a photo of a cat and it will still guess a plant species unless explicitly trained to reject unfamiliar inputs. I added an **out-of-distribution (OOD) rejection step** so non-plant photos or unrecognizable shots are flagged rather than hallucinated.

### 3. Calibrated confidence

When a model reports 90% confidence, it should be right roughly nine times out of ten. Raw neural networks are notoriously overconfident. **Confidence calibration** ensures the score is trustworthy enough to drive downstream routing—deciding automatically when the local model is sure and when to escalate.

The app can also aggregate **multiple photos** of the same plant (leaf, stem, full view) into one combined prediction.

### 4. Mobile export with numerical parity checks

On-device models must be small and fast, yet converting weights to mobile runtimes can introduce subtle numerical drift. Every export is tested for **numerical parity** against the original PyTorch model and benchmarked on real iOS and Android hardware—not just desktop GPUs.

### 5. Large-model fallback and shadow rollouts

In production, the on-device model runs first. If confidence falls below threshold or the input looks unfamiliar, the app escalates to **Gemini** as a fallback. You get instant, near-zero-cost predictions for the common majority, backed by frontier reasoning for tough cases.

New models never replace production models overnight. They run first in **shadow mode**, comparing predictions silently against the live system, and roll out **class by class** only once metrics prove parity—with dry-run checks and instant rollback.

## Privacy by design

The training repository is strictly separated from the production app database. It holds code, configs and aggregate metrics—**never** raw database exports, user IDs or unrestricted user photos. That separation makes privacy compliance and [Québec Law 25 impact assessments](/blog/quebec-law-25-generative-ai-smb/) dramatically simpler.

## What an SMB can take from this

You probably are not shipping a consumer plant-scanning app. Yet the exact same hybrid pattern applies to industrial and SMB problems:

- **Visual quality inspection** on a factory floor with spotty Wi-Fi.
- **Document classification and routing** across tens of thousands of PDFs per month.
- **Catalog or part recognition** on tablets used by field technicians.

You do not need millions of rows to test whether a custom model makes sense—a few hundred labelled examples per category is often enough for a reliable proof of concept. Explore our [custom AI model development service](/services/ai-model-development/) or [book a free 30-minute call](mailto:hello@xavierjodoin.com) to talk through your use case.
