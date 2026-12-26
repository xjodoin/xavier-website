---
title: "Québec Law 25 checklist for SMBs using generative AI"
description: "Can your team use ChatGPT with customer data? Walk through a support ticket and nine checks for privacy, access and data transfers in Québec."
publishDate: "2026-12-09"
updatedDate: "2026-12-26"
lang: en
translationKey: "law-25-generative-ai"
tags:
  - ai
  - privacy
  - business
---

**Can we use ChatGPT to answer a customer?** Start with the part of the question that requires no personal information. If the task needs a customer record, first review the purpose, access permissions and where the provider processes the data with your privacy officer.

**Example.** A customer sends a receipt and asks whether they can return an unopened item after 15 days. Give the assistant the public return policy and the general question. Leave the receipt, name and order number in your system. A staff member checks the purchase date and any exceptions before replying.

> **Want to review a workflow like this?** I’m Xavier Jodoin, an independent AI consultant in Montreal. [See how I map data flows for Québec businesses](/services/ai-consulting/) or [request a free 30-minute call](mailto:hello@xavierjodoin.com).

This guide is general information. For advice on your situation, consult a lawyer or Québec’s Commission d’accès à l’information.

## Does Québec Law 25 apply to generative AI?

Yes. Québec’s [private-sector privacy act](https://www.legisquebec.gouv.qc.ca/en/document/cs/P-39.1), amended by Law 25, generally applies when a business handles information that can identify a person directly or indirectly. The same customer details can appear in a prompt, an attachment or a log. Review all three. Sections 3.3, 12.1 and 17 address system projects, automated decisions and transfers outside Québec.

## The five Law 25 obligations that directly affect AI

### 1. A designated privacy officer

Every company must designate a person in charge of protecting personal information. By default, that is the highest-ranking authority (often the CEO or owner), who may delegate the role in writing. Their title and contact details must be published on your website. This is the person who should approve AI tools that touch personal information.

### 2. Privacy Impact Assessments (PIA / EFVP)

Law 25 requires a Privacy Impact Assessment before acquiring, developing or overhauling any information system that involves personal information. Connecting an AI agent to your CRM or inbox qualifies. For an SMB, a PIA does not need to be an 80-page binder: it is a proportionate review documenting what data is used, for what purpose, where it travels, what risks exist and how they are mitigated.

### 3. Cross-border transfers outside Québec

Before disclosing personal information outside Québec, conduct a PIA. Consider sensitivity, purpose, contractual safeguards and the legal framework at the destination. The assessment must establish adequate protection. Document the transfer in a written agreement reflecting the assessment and any agreed safeguards.

### 4. Exclusively automated decisions

If a decision about an individual is made *exclusively* by an automated system (for example, auto-rejecting a credit application or screening out job applicants without human review), the business must **inform the person**. Upon request, it must also explain the personal information used, the reasons and principal factors behind the decision, and give the person an opportunity to submit observations to a staff member capable of reviewing the decision.

That is one more reason to keep **human approval** inside your AI workflows: a draft or recommendation reviewed by a person is not an exclusively automated decision.

### 5. Transparency and valid consent

You must inform individuals how their information is used—typically through a plain-language privacy policy on your website—and obtain valid consent when required, including for website cookies and tracking technologies.

## What if personal information is exposed?

Keep a register of confidentiality incidents. If an incident poses a risk of serious injury, promptly notify the CAI and affected people as required by sections 3.5 to 3.8 of the Act.

## Good practices with ChatGPT, Copilot and AI agents

- **Use business or enterprise accounts, not personal free accounts.** Commercial plans from major providers typically state contractually that your prompts and files are not used to train public models, and include admin controls. Always verify your provider's terms.
- **Minimize the data.** Removing a name alone may leave someone identifiable from a combination of facts. Test with fictional examples first.

- **Adopt a one-page internal AI policy.** State clearly which tools are approved, which data is prohibited and who to ask when in doubt.
- **Choose where data is processed.** Several cloud providers now offer Canadian regions. For sensitive workloads, [custom or local models](/services/ai-model-development/) running on your own infrastructure are a realistic option.
- **Keep audit logs.** Every action taken by an AI agent should be logged: what it read, what it produced and who approved it.

## Law 25 checklist before launching an AI project

Before wiring an AI tool or agent to personal information, make sure you can answer yes to these nine checks:

1. Our privacy officer is designated and their contact details are published on our site.
2. We know exactly which personal information the tool will process, and why.
3. We know where that data is processed and stored (Québec, Canada or abroad).
4. If it leaves Québec, we completed a PIA confirming adequate protection and have a contract governing it.
5. The vendor does not train its models on our data, or we accepted that knowingly.
6. A person reviews decisions that materially affect a customer or employee.
7. The tool's actions are logged.
8. Our privacy policy reflects this use.
9. Our team knows the internal AI usage policy.

## Start with one example

Pick a common customer question. Write down which facts the assistant needs and which ones staff can verify separately. Take that list to your privacy officer before connecting a live inbox.
