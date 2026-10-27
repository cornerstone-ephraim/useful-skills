---
name: try-zya
description: Design, adapt, implement, plan, audit, or simplify expressive editorial web interfaces using Zya-inspired composition and purposeful motion without copying Zya's brand, layouts, content, or identity. Use when the user explicitly invokes try-zya, requests a Zya-inspired interface or motion system, wants typography-led spatial composition, masking, shared-element continuity, responsive choreography, motion hierarchy, or asks to audit or simplify a prior try-zya treatment. Supports HTML/CSS/JS and frontend frameworks at subtle, balanced, or experimental intensity.
---

# Try Zya

Create original interfaces using the reference's design reasoning, not its visual identity.

> Borrow the grammar. Never copy the sentence.

## Establish direction

Identify the product, audience, primary action, emotional tone, existing brand, content hierarchy, technical environment, performance constraints, and accessibility requirements. Preserve explicit constraints and existing identity. If sufficient context exists, proceed without unnecessary questions.

Determine the mode:

- **Generate:** Design and implement from a brief.
- **Adapt:** Improve an existing interface without unnecessary redesign.
- **Motion:** Preserve the visual design and rebuild only its motion system.
- **Audit:** Inspect composition, motion, responsiveness, performance, accessibility, and originality before changing code.
- **Simplify:** Remove competing or meaningless motion while preserving useful continuity and feedback.
- **Plan:** Specify the design and motion architecture without implementation.

Use `zya_intensity: 2` by default:

- **1 — Subtle:** Conventional layout, refined typography, restrained masks and feedback.
- **2 — Balanced:** Editorial composition, stronger scale, selected spatial transitions and continuity.
- **3 — Experimental:** Unusual spatial layouts, pinned chapters, orbital relationships, and stronger choreography when justified.

Intensity never overrides usability, accessibility, performance, originality, or the motion budget.

## Follow the design sequence

1. Establish the static content hierarchy and primary action.
2. Design the resting and destination states.
3. Build a usable responsive layout before animation.
4. Select only moments where motion explains reveal, emphasis, continuity, navigation, progression, feedback, or atmosphere.
5. Assign each meaningful animation one role and a magnitude tier.
6. Choose the transition and multi-element choreography.
7. Define desktop, tablet, mobile, and reduced-motion behavior.
8. Select triggers only after the visual relationship is clear.
9. Choose the simplest implementation technology that can express the behavior.
10. Verify performance, accessibility, responsiveness, and originality.

Do not start by writing scroll listeners or animation timelines.

## Control motion hierarchy

Use four tiers as relative guidance:

- **Micro:** Hover, focus, press, and small feedback.
- **Component:** Card, media, or text state changes.
- **Section:** Major spatial or chapter transitions.
- **Page:** Route, splash, or shared-element handoffs.

For each viewport or scene, default to one dominant motion, one or two supporting motions, necessary micro-feedback, and only subordinate ambient motion. Consolidate timing and easing into reusable tokens. Prefer the shortest duration that preserves clarity.

Choreograph structure before decoration: container before content, primary message before supporting content, and interactive response before atmosphere. Do not stagger elements that should be perceived as one unit.

## Choose purposeful primitives

Select from masking, expand reveal, typography reveal, highlight wipe, spatial transition, orbital motion, shared-element handoff, and ambient motion. Use a primitive only when it expresses the assigned role.

- Prefer continuity when the same conceptual object changes location, scale, or function.
- Use orbital motion only for a meaningful system or relationship.
- Use large spatial travel only for significant navigation or progression.
- Keep feedback fast and perceivable.
- Keep atmosphere optional and visually subordinate.
- Reject generic fade-up treatment repeated across unrelated content.

Read [references/design-system.md](references/design-system.md) when making detailed composition, motion-role, primitive, choreography, timing, framework, or originality decisions. Use `rg` against its headings to load only the relevant sections.

## Adapt across viewports

Do not shrink desktop choreography onto mobile.

- **Desktop to tablet:** Reduce travel, image count, stagger, orbit radius, and low-priority parallax.
- **Tablet to mobile:** Recompose horizontal or pinned scenes into semantic vertical flow; remove cursor dependencies and unnecessary overlaps.
- **Reduced motion:** Preserve content and final states while removing parallax, long travel, forced scroll choreography, ambient motion, and unnecessary stagger. Retain essential focus and interaction feedback.

Never hide information when animation fails or reduced motion is enabled.

## Select implementation technology

Escalate only as complexity requires:

1. CSS transitions;
2. CSS keyframes;
3. Intersection Observer;
4. Web Animations API;
5. framework-native animation;
6. Motion or Framer Motion;
7. GSAP or advanced scroll orchestration.

Reuse the project's existing stack when appropriate. Do not add a heavy dependency for a small interaction. Prefer `transform` and `opacity`; treat animated layout, filters, large blurs, shadows, clip paths, fixed layers, video, and scroll handlers as performance risks requiring verification. Use `will-change` sparingly.

## Preserve accessibility

Preserve semantic order, keyboard access, visible focus, readable contrast, touch access, and all essential content. Do not make hover, pointer movement, scroll velocity, or animation completion the only path to information or controls. Route formal WCAG, ARIA, screen-reader, focus-management, contrast, and conformance work to `$a11y`.

## Enforce originality

Preserve useful design DNA such as spatial confidence, typography-led hierarchy, masking, deliberate whitespace, asymmetry, media-as-layout, continuity, responsive choreography, and restraint.

Do not copy Zya's colors, fonts, logo, copy, imagery, section sequence, page architecture, exact timing, orbital composition, or layout. Ask whether the result still fits the product if Zya is never mentioned. If it resembles a recreation, reinterpret at least one major composition decision around the user's brand and job-to-be-done.

## Produce the requested output

Return only what the mode needs: design rationale, art direction, motion plan, audit, implementation plan, code, responsive strategy, reduced-motion strategy, or originality warning.

For a motion plan, specify each scene's role, pattern, element, tier, trigger, choreography, mobile adaptation, reduced-motion behavior, and implementation recommendation before selecting a library.

For an audit, rank verified issues across hierarchy, competing or meaningless motion, timing and easing consistency, responsive choreography, reduced motion, performance, accessibility risk, originality, and implementation complexity. Do not implement during an audit unless the user asks.

Read [references/usage-guide.md](references/usage-guide.md) when the user needs prompting examples, mode examples, intensity examples, or a reusable request template.
