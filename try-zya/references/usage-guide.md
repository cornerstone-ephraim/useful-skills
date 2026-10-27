# try-zya — Usage Guide

## What `try-zya` Does

`try-zya` helps you apply a Zya-inspired design and motion philosophy to websites
and interfaces without cloning Zya's brand or exact layouts.

Use it when you want:

- expressive editorial layouts;
- typography-led composition;
- purposeful animation;
- spatial transitions;
- masking;
- shared-element continuity;
- strong motion hierarchy;
- responsive choreography;
- art direction that still belongs to your own product.

The guiding idea is:

> Borrow the grammar. Never copy the sentence.

---

# 1. Basic Usage

You can invoke the skill directly:

```text
Use try-zya to redesign this landing page.
```

Or:

```text
Use try-zya on this hero section.
```

Or:

```text
Give this interface a try-zya motion treatment.
```

You do not need to specify every animation.

The skill should first determine:

- what deserves motion;
- why it deserves motion;
- which motion role it serves;
- how strong that motion should be;
- what happens on mobile;
- what happens with reduced motion.

---

# 2. Zya Intensity

You can control how strongly the philosophy affects the interface.

## Intensity 1 — Subtle

Prompt:

```text
Use try-zya at intensity 1.
```

Expect:

- conventional layout;
- stronger typography;
- polished hover behavior;
- subtle masked reveals;
- restrained component transitions;
- no experimental navigation by default.

Best for:

- fintech;
- SaaS;
- corporate;
- enterprise;
- production product pages.

Example:

```text
Use try-zya at intensity 1 on this fintech landing page.

Keep the existing brand colors and typography.
I want the experience to feel more intentional and premium, but not experimental.
Focus on the hero, CTA interactions, product screenshots, and section entrances.
```

---

## Intensity 2 — Balanced

Prompt:

```text
Use try-zya at intensity 2.
```

This is the recommended default.

Expect:

- editorial composition;
- larger typography;
- masking;
- selected spatial transitions;
- shared-element continuity;
- more deliberate media integration.

Example:

```text
Use try-zya at intensity 2 for this AI product launch page.

The product is collaborative writing software.
Keep the brand minimal and monochrome.
Use motion to communicate how ideas move from rough notes into a polished document.
Do not turn it into an animation showcase.
```

---

## Intensity 3 — Experimental

Prompt:

```text
Use try-zya at intensity 3.
```

Expect:

- more aggressive typography;
- unusual spatial layouts;
- pinned or horizontal chapters where justified;
- orbital or radial relationships;
- stronger shared-element transitions;
- more expressive section changes.

Example:

```text
Use try-zya at intensity 3 for a creative music platform.

The experience should feel cinematic and editorial.
Albums, artists, and listeners should feel spatially connected.
You may use orbital composition and horizontal storytelling, but keep mobile
usable and create a reduced-motion version.
```

---

# 3. Modes

`try-zya` supports several ways of working.

---

## Generate

Use when creating a page from scratch.

```text
Use try-zya generate mode.

Create a landing page for an AI research assistant.
Audience: university students.
Primary action: start a free workspace.
Brand personality: intelligent, calm, slightly experimental.
Intensity: 2.
Tech: Next.js and Tailwind.
```

Expected process:

1. establish hierarchy;
2. choose composition;
3. identify motion-worthy moments;
4. create motion plan;
5. define responsive behavior;
6. implement.

---

## Adapt

Use when the interface already exists.

```text
Use try-zya adapt mode on this page.

Do not redesign the entire page.
Keep the current typography, colors, content, and component structure.
I mainly want better composition, motion hierarchy, media treatment, and section
transitions.
```

Useful when:

- a site feels flat;
- motion feels generic;
- composition feels too template-like;
- you want stronger art direction without a full rebuild.

---

## Motion

Use when you like the design but not the animation.

```text
Use try-zya motion mode.

Do not change the visual design.
Rework only the motion system.

The current page uses fade-up animations everywhere.
Replace them with a more purposeful system and explain the role of each major
animation before implementing it.
```

---

## Audit

Use for review.

```text
Audit this page with try-zya.
```

More specific:

```text
Use try-zya audit mode on this implementation.

Check:
- motion hierarchy;
- timing consistency;
- competing animations;
- meaningless animation;
- mobile choreography;
- prefers-reduced-motion;
- performance;
- accessibility;
- originality.

Rank issues by severity.
```

---

## Simplify

Use when an implementation feels too busy.

```text
Use try-zya simplify mode.

This hero feels overanimated.
Keep only the motion that improves continuity, hierarchy, or feedback.
Remove competing atmospheric effects.
```

---

## Plan

Use before coding.

```text
Use try-zya plan mode.

Do not write code yet.
Create the motion architecture for this page.
```

Useful for:

- design review;
- handing work to another developer;
- planning timelines;
- avoiding random animation decisions during implementation.

---

# 4. Example Motion Plan Request

Prompt:

```text
Use try-zya plan mode for this landing page.

Sections:
1. splash
2. hero
3. three product capabilities
4. customer stories
5. pricing
6. final CTA

The product is a creative collaboration platform.
Intensity: 2.
```

A useful output would resemble:

```text
TRY-ZYA MOTION PLAN

Splash
Role: Continuity
Pattern: Shared-element handoff
Element: Brand mark
Tier: Page
Trigger: Initial visit
Mobile: Shortened transition
Reduced motion: Render final navbar state immediately

Hero headline
Role: Reveal
Pattern: Masked typography reveal
Tier: Component
Stagger: 60–80ms
Trigger: Splash handoff completes

Hero media
Role: Reveal
Pattern: Expand reveal
Tier: Component
Trigger: Headline establishes

Primary CTA
Role: Feedback
Pattern: Clip fill
Tier: Micro
Trigger: Hover / focus

Capabilities
Role: Progression
Pattern: Sequential spatial transition
Tier: Section
Desktop: Horizontal chapter sequence
Mobile: Vertical stack
Reduced motion: Static stacked layout

Customer stories
Role: Reveal
Pattern: Media mask + copy stagger
Tier: Component

Pricing
Role: Emphasis
Pattern: Restrained highlight wipe
Tier: Micro / Component

Final CTA
Role: Continuity
Pattern: Return of earlier brand motif
Tier: Component
```

---

# 5. Example: Fintech Landing Page

Prompt:

```text
Use try-zya at intensity 1 on this remittance landing page.

Goals:
- trust;
- speed;
- clarity;
- conversion.

Do not use orbital motion.
Do not use horizontal scroll.
Keep the layout accessible and straightforward.

Use Zya-inspired motion only where it improves hierarchy or product understanding.
Tech: React + Tailwind.
```

Expected interpretation:

- restrained typography reveal;
- media window for transfer flow;
- fast CTA feedback;
- subtle shared-state continuity;
- no experimental navigation;
- limited ambient animation;
- mobile-first fallback.

---

# 6. Example: Portfolio

Prompt:

```text
Use try-zya at intensity 3 for my frontend engineering portfolio.

I want the case studies to feel like chapters rather than cards.
Use large typography, unexpected image crops, spatial transitions, and strong
continuity between the project index and project detail pages.

Do not copy Zya's color palette or layout.
```

Possible result:

- project index built as editorial chapters;
- thumbnail-to-detail shared transition;
- page-tier project handoff;
- mask-revealed case study media;
- horizontal progression on wide screens;
- vertical mobile composition;
- reduced-motion static transitions.

---

# 7. Example: SaaS Product Page

Prompt:

```text
Use try-zya adapt mode on this SaaS landing page.

The current design is clean but generic.

Keep:
- colors;
- logo;
- copy;
- product screenshots.

Improve:
- typographic hierarchy;
- media composition;
- section transitions;
- hover interactions;
- motion consistency.

Intensity: 2.
```

The skill should avoid replacing the whole design.

It should identify a few high-value interventions.

---

# 8. Example: Shared Element Handoff

Prompt:

```text
Use try-zya to create a shared-element transition from the hero product screenshot
into the interactive demo section.

Explain the start state, end state, motion role, timing tier, mobile fallback, and
reduced-motion behavior before coding it.
```

Expected thinking:

```text
Role: Continuity

Start state:
Product screenshot exists as a framed preview inside the hero.

End state:
The same visual object becomes the full interactive workspace.

Transition:
Scale and translate the existing visual container rather than fading one screenshot
out and another in.

Tier:
Page or Section depending on distance and scene importance.

Mobile:
Shorter transform with less travel.

Reduced motion:
Render the demo directly in its final position.
```

---

# 9. Example: Replace Generic Fade-Ups

Prompt:

```text
Use try-zya motion mode.

Every section currently uses:

opacity: 0;
transform: translateY(20px);

Replace this generic fade-up system with purposeful motion.

Do not add more animation overall.
```

The skill should determine:

- which sections need no entrance animation;
- which need mask reveals;
- which need media expansion;
- which benefit from continuity;
- which only need micro-feedback.

---

# 10. Example: Horizontal Storytelling

Prompt:

```text
Use try-zya for the "How it works" section.

There are four steps.
On large screens I want them to feel like a spatial journey.
On mobile they should become a normal vertical sequence.

Intensity: 2.
```

Expected architecture:

```text
Desktop:
Pinned section
Horizontal chapter progression
One dominant spatial motion
Minimal supporting motion

Mobile:
Normal document flow
Vertical sequence
No pinning
Same content order

Reduced motion:
Static vertical or horizontally scrollable layout without forced animation
```

---

# 11. Example: Orbital Composition

Prompt:

```text
Use try-zya to design a section showing how creators, clients, files, comments,
and approvals connect around one project workspace.

Use orbital composition only if it helps communicate the relationship.

Intensity: 3.
```

The skill should first justify whether orbital motion is meaningful.

If yes:

```text
Center:
Project workspace

Orbiting objects:
Creators
Clients
Files
Comments
Approvals

Motion:
Slow parent rotation

Readable labels:
Counter-rotate child contents

Mobile:
Convert to stacked relationship diagram or simplified radial arrangement

Reduced motion:
Static radial composition
```

---

# 12. Example: Hero Motion Budget

Prompt:

```text
Use try-zya to fix this hero.

Right now:
- the logo flies in;
- headline slides upward;
- background rotates;
- cards float;
- CTA pulses;
- decorative shapes orbit.

It feels chaotic.
```

Expected recommendation:

```text
Dominant:
Logo-to-navigation continuity

Supporting:
Masked headline reveal

Micro:
CTA hover/focus response

Remove:
Background rotation
Floating cards
Pulsing CTA
Decorative orbit

Reason:
The hero currently has multiple competing dominant motions.
```

---

# 13. Example: Mobile Recomposition

Prompt:

```text
Use try-zya to adapt this desktop animation for mobile.

Desktop uses:
- pinned horizontal section;
- oversized type;
- overlapping media;
- cursor-reactive images.

Do not simply shrink everything.
```

Expected response:

```text
Desktop → Tablet:
- reduce travel distance;
- simplify overlap;
- shorten stagger.

Tablet → Mobile:
- remove pinning;
- stack chapters vertically;
- place media beneath corresponding text;
- remove cursor dependency;
- preserve semantic content order.

Reduced motion:
- render static vertical chapters;
- keep only focus/interaction feedback.
```

---

# 14. Example: Reduced Motion

Prompt:

```text
Use try-zya to create the reduced-motion version of this page.

Do not remove information.
Only remove unnecessary choreography.
```

Expected decisions:

- shared elements appear in destination state;
- horizontal forced scroll becomes standard layout;
- parallax removed;
- ambient orbit stopped;
- long staggers collapsed;
- hover/focus feedback preserved;
- semantic reading order unchanged.

---

# 15. Example: Choosing an Animation Technology

Prompt:

```text
Use try-zya to implement these interactions.

Before choosing a library, tell me which ones should be:
- CSS;
- Intersection Observer;
- Framer Motion;
- GSAP.

Do not add dependencies unless justified.
```

Expected approach:

```text
Button fill
→ CSS

Simple viewport text reveal
→ CSS + Intersection Observer

Shared card-to-page transition
→ Framer Motion / Motion if the project already uses React

Complex pinned multi-scene scroll choreography
→ GSAP only if precision and sequencing justify it
```

---

# 16. Example: Generate With Technical Constraints

Prompt:

```text
Use try-zya generate mode.

Build a launch page for a developer tool.

Constraints:
- Next.js;
- TypeScript;
- Tailwind;
- no GSAP;
- use Motion only if necessary;
- Lighthouse performance matters;
- mobile must work without horizontal scroll;
- reduced-motion support is mandatory.

Intensity: 2.
```

This gives the skill enough information to make implementation decisions without
defaulting to heavy animation libraries.

---

# 17. Example: Audit Existing Code

Prompt:

```text
Use try-zya audit mode on this component.

Do not rewrite it immediately.

First return:
1. current motion roles;
2. hierarchy problems;
3. timing problems;
4. accessibility issues;
5. performance risks;
6. originality concerns;
7. recommended changes.

Then provide the revised implementation.
```

---

# 18. Example: Ask for Design Only

You can use the skill without code.

```text
Use try-zya to art-direct this page.

Do not write code.
Give me:
- layout direction;
- typography approach;
- image treatment;
- motion concepts;
- section choreography;
- responsive transformations.
```

---

# 19. Example: Ask for Code Only After Planning

```text
Use try-zya plan mode first.

After the plan, implement only the hero.
Do not build the remaining sections yet.
```

This is useful for iterating without committing to a full-page implementation.

---

# 20. Useful Prompt Template

Copy and adapt:

```text
Use try-zya.

Mode: [generate | adapt | motion | audit | simplify | plan]
Intensity: [1 | 2 | 3]

Product:
[what the product is]

Audience:
[who it is for]

Primary goal:
[main action or outcome]

Brand:
[personality, colors, type, existing identity]

Sections:
[list major sections if known]

Motion goals:
[what motion should help communicate]

Do not:
[list things to avoid]

Tech:
[framework / libraries / constraints]

Responsive requirements:
[mobile behavior]

Accessibility:
[reduced motion / keyboard / other requirements]
```

---

# 21. Short Prompt Templates

## Create

```text
Use try-zya at intensity 2 to create this landing page.
Keep the brand original and give me a motion plan before implementation.
```

## Adapt

```text
Use try-zya adapt mode.
Preserve the existing brand and structure, but improve composition and motion.
```

## Motion only

```text
Use try-zya motion mode.
Keep the design. Rebuild the motion system around purposeful roles.
```

## Audit

```text
Audit this page using try-zya and rank the issues by severity.
```

## Simplify

```text
Use try-zya simplify mode.
Reduce competing motion without making the page feel static.
```

## Mobile

```text
Use try-zya to recompose this motion system for mobile.
Do not just scale the desktop animation down.
```

## Reduced motion

```text
Create the try-zya reduced-motion version while preserving all information.
```

---

# 22. What Good `try-zya` Output Should Feel Like

Good output should feel:

- deliberate;
- editorial;
- coherent;
- spatial;
- brand-aware;
- responsive;
- technically justified;
- restrained.

It should not feel:

- copied;
- overanimated;
- randomly cinematic;
- dependent on one animation library;
- desktop-only;
- inaccessible;
- visually loud without hierarchy.

---

# 23. A Quick Test

Before accepting a `try-zya` implementation, ask:

```text
What is the dominant motion in this viewport?
What is it explaining?
What are the supporting motions?
Could any animation be removed without losing meaning?
Does the mobile version recompose instead of shrink?
Does reduced motion preserve all information?
Does this still look like my brand?
Would this design make sense if Zya had never existed?
```

If the answers are strong, the skill is doing its job.

---

# 24. Core Reminder

The skill should never optimize for resemblance.

It should optimize for design reasoning.

> Borrow the grammar. Never copy the sentence.
