---
name: ui-audit
description: Audit an existing web or app interface for visual hierarchy, typography, spacing, layout, design-system consistency, navigation, information architecture, cognitive load, feedback, errors, empty states, onboarding, responsive presentation, trust signals, and UI copy. Use when Codex needs to inspect a product surface, identify evidence-backed UI/UX problems, prioritize improvements, compare implementation with its governing design language, or produce a self-contained remediation plan. Route formal accessibility, WCAG, ARIA, keyboard, focus, and screen-reader work to the a11y skill.
---

# UI Audit

Evaluate interfaces relative to their users, jobs, product intent, and governing design system. Prefer no finding to an unsupported finding. Preserve product identity; do not redesign from personal taste.

## Establish scope and mode

1. Identify one coherent product surface and its primary user task. Honor narrower user scope.
2. Determine the requested mode:
   - **Audit:** inspect and report only.
   - **Plan:** write implementation-ready changes for selected findings.
   - **Implement:** modify the product only when explicitly requested.
3. State what evidence is available: rendered UI, screenshots, routes, source, design files, analytics, research, or documented decisions.
4. Label any material evidence gaps. Do not present unrendered aesthetic assumptions as observed facts.

## Reconstruct the local design language

Trace the selected surface from routes and layouts through compositions, components, variants, tokens, themes, styles, and user-facing copy. Inspect only owners that reach the surface through imports, props, configuration, inheritance, or generated artifacts.

Record:

- audited surface and primary job;
- governing design sources and current decisions;
- relevant tokens, primitives, variants, and exemplars;
- known constraints and explicit exceptions;
- rendered states and responsive branches inspected.

Do not infer a contract from naming, repetition, proximity, or an undocumented preference.

## Generate candidates

Use [references/audit-framework.md](references/audit-framework.md) to inspect relevant categories. Consider:

- hierarchy and reading flow;
- typography, spacing, color, elevation, borders, icons, and motion;
- navigation and wayfinding;
- grouping, progressive disclosure, cognitive load, and information architecture;
- affordance, feedback, validation, errors, loading, empty, success, and disabled states;
- onboarding, personalization, localization, trust, and social proof when relevant;
- responsive behavior and consistency across sibling variants.

Treat heuristics as prompts, not universal laws. A difference is not a defect merely because it is unusual.

## Apply the proof gate

Keep a candidate only when the evidence supports all three:

1. **Contract:** A governing design rule, established product pattern, user-research result, or direct contradiction within the same task establishes the intended property.
2. **Runtime:** The cited owner, token, component, content, or behavior demonstrably reaches the audited surface.
3. **Correction:** The evidence determines one concrete improvement without inventing product intent.

For hierarchy, discoverability, density, clarity, or perceived coherence, require rendered or user evidence. Source code alone may establish implementation differences but not their perceptual effect.

## Falsify findings

Re-open the evidence and delete a candidate when:

- the rule does not govern this surface or state;
- a documented exception or valid lifecycle difference explains it;
- the runtime path is unproven;
- multiple incompatible corrections remain equally plausible;
- the change would invent product strategy or brand direction;
- another finding describes the same root cause;
- the issue is primarily functional correctness, performance, architecture, SEO, or accessibility outside the requested scope.

Route accessibility candidates to `$a11y`. For combined audits, keep the UI and accessibility findings in distinct sections and let `$a11y` govern standards-based conclusions.

## Report

Return at most five high-value findings unless the user asks for exhaustive coverage. Order by evidence strength, user impact, reach, and correction cost.

Include:

```text
## Audit context
- Surface:
- Primary task:
- Evidence inspected:
- Design language:
- Constraints and gaps:

## Findings
| # | Problem | User impact | Evidence | Proposed change | Scope | Confidence |

## Improve first
<One highest-leverage supported finding, or “No supported recommendation.”>
```

Use `Confirmed`, `Strong`, or `Moderate` confidence only after the proof gate. Do not pad the report to reach a quota. If no candidate survives, say so.

## Plan selected changes

When the user asks for a plan, make it executable without relying on conversation history:

- state the problem, intended outcome, and non-goals;
- cite exact files, components, tokens, variants, and affected states;
- specify the single chosen correction and reuse existing owners where possible;
- list implementation steps in dependency order;
- include responsive, content, interaction, regression, and visual-verification requirements;
- record accessibility verification under `$a11y` when applicable.

Do not create a shared primitive from repetition alone. Prove shared ownership and consumers first.

## Implement only with authorization

When implementation is explicitly requested, preserve behavior and product identity, reuse existing design-system owners, make the smallest coherent change, and verify the rendered result across affected states and viewport sizes. Do not silently expand an audit request into source changes.

## Source discipline

- Use the [UI Audit framework](https://github.com/tommygeoco/ui-audit) for broad UX decision categories and pattern prompts.
- Use [Improve UI](https://www.ui-skills.com/skills/ibelick/improve-ui) for evidence tracing, proof gates, falsification, and self-contained plans.
- Prefer current product evidence over generic heuristics.
- Cite external sources when research materially supports a finding; distinguish external guidance from local product contracts.
