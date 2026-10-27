---
name: a11y
description: Audit, explain, design, implement, and verify accessible web interfaces using The A11Y Project's practical guidance and current WCAG/WAI standards. Use for accessibility reviews, a11y bugs, semantic HTML, ARIA, keyboard and focus behavior, forms, images and alt text, headings, tables, color contrast, reduced motion, media alternatives, responsive reflow, screen-reader support, accessibility testing, remediation plans, and accessible component implementation in HTML, CSS, JavaScript, or web frameworks.
---

# A11Y

Use disability-centered, standards-grounded reasoning to prevent and remove barriers. Prefer native HTML semantics and simple interaction patterns over custom ARIA-heavy implementations.

## Establish the task

1. Identify whether the user wants an audit, explanation, design review, implementation, or verification.
2. Inspect the relevant source, rendered interface, test output, or design artifact. Do not infer conformance from source code alone when runtime behavior matters.
3. Establish the target standard and level when stated. Otherwise use current WCAG Level AA as the practical baseline and label that assumption.
4. Identify affected user groups and tasks, including keyboard, screen-reader, low-vision, zoom, motion-sensitive, cognitive, hearing, speech, and touch users as relevant.

## Apply the workflow

### 1. Review structure and meaning

- Prefer native elements whose semantics and keyboard behavior match the interaction.
- Check page language, unique titles, landmarks, heading hierarchy, lists, data tables, accessible names, and meaningful reading order.
- Treat ARIA as a supplement. Do not add a role that duplicates or conflicts with native semantics.

### 2. Review interaction

- Verify complete keyboard operation, logical focus order, visible focus, skip mechanisms, and no keyboard traps.
- For dialogs, menus, disclosures, tabs, live updates, drag-and-drop, and custom widgets, inspect focus entry, movement, dismissal, restoration, name, role, state, and value.
- Ensure hidden or inactive content is not focusable or exposed unexpectedly.

### 3. Review content and input

- Check descriptive links and controls, plain instructions, text alternatives, captions, transcripts, and alternatives for complex visuals.
- Check labels, grouping, autocomplete, required-state communication, instructions, validation, error identification, and recovery.
- Do not use placeholder text as the only label. Do not communicate meaning through color, position, shape, or sound alone.

### 4. Review presentation and adaptation

- Check text and non-text contrast, zoom to 200%, reflow at narrow viewports, text spacing, orientation, target size, and touch spacing.
- Honor reduced-motion preferences and provide controls for moving, flashing, or auto-playing content.
- Test forced-colors/high-contrast modes where relevant. Preserve browser zoom.

### 5. Test in layers

Use automation for detectable failures, then perform manual checks automation cannot establish:

1. Validate markup and run the project's existing accessibility tooling.
2. Navigate the complete task with keyboard only.
3. Inspect the accessibility tree, accessible names, roles, states, and relationships.
4. Test zoom, reflow, contrast, reduced motion, and forced colors.
5. Test representative flows with at least one appropriate screen reader when the task and environment permit.
6. Recommend testing with disabled people or an accessibility professional for high-risk or formal-conformance work.

Never claim that an automated score, checklist, or passing test suite proves a product is fully accessible.

## Implement fixes

- Fix root semantics and interaction design before layering ARIA or JavaScript patches.
- Preserve existing behavior unless inaccessible behavior must change; explain that change.
- Add regression tests that assert user-observable semantics and keyboard behavior rather than implementation details.
- Avoid adding dependencies when platform features or existing project tools are sufficient.
- Verify the rendered result after changes. Run focused tests first, then broader relevant checks.

## Report findings

Order findings by user impact and task blockage, not by code location. For each finding include:

- affected users and blocked or degraded task;
- evidence and reproduction steps;
- relevant WCAG success criterion when confidently mapped;
- exact remediation direction;
- verification method.

Distinguish confirmed failures from risks requiring manual validation. Avoid severity inflation and avoid promising legal compliance. When legal obligations determine scope, recommend qualified legal or accessibility review.

## Coordinate with UI audits

Keep accessibility conclusions standards- and disability-centered. Do not report subjective visual polish, brand consistency, generic UX taste, or design-system drift as accessibility failures. Route broader hierarchy, typography, spacing, navigation, cognitive-load, product-state, and interface-consistency work to `$ui-audit`. For combined reviews, keep UI findings separate from WCAG-mapped accessibility findings.

## Load the checklist reference

Read [references/audit-checklist.md](references/audit-checklist.md) for category prompts, testing coverage, reporting guidance, and primary sources when conducting an audit or implementing a broad remediation.

## Source discipline

- Use [The A11Y Project checklist](https://www.a11yproject.com/checklist/) for practical audit prompts.
- Use current [W3C WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/) and [WAI-ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/) to verify normative requirements and interaction patterns.
- Browse current primary sources when criterion wording, version differences, legal requirements, or browser/assistive-technology behavior could affect the answer.
- Cite the exact source near standards-dependent claims when the user requests research, an audit report, or formal traceability.
