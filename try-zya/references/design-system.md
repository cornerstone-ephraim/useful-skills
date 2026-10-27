---
name: try-zya-skill-creation-instructions
description: >
  Build specification for creating the `try-zya` skill: a design and frontend
  implementation skill that adapts Zya-inspired design architecture, composition,
  interaction patterns, and motion philosophy without copying Zya's brand identity
  or exact layouts.
---

# try-zya — Skill Creation Instructions

## 1. Purpose

Create a skill named `try-zya`.

`try-zya` is a design and frontend implementation skill for creating expressive,
editorial, spatial web interfaces inspired by the underlying design reasoning of
the Zya waitlist experience.

The skill should help a user:

- design new interfaces from scratch;
- adapt an existing interface using Zya-inspired principles;
- add or revise motion without redesigning the page;
- audit motion, interaction, and composition;
- simplify over-animated interfaces;
- produce motion plans before implementation;
- translate the philosophy across frameworks and product categories.

The skill must **adapt the design grammar, not copy the visual identity**.

Its central rule is:

> Borrow the grammar. Never copy the sentence.

The skill should preserve the reasoning behind the reference experience while
changing the visual expression to fit the user's product, brand, content, audience,
and technical environment.

---

# 2. Core Positioning

The skill is not:

- a Zya clone generator;
- a collection of copied sections;
- a library of fixed animation snippets;
- a command to "make it look like Zya";
- a requirement to use GSAP, Framer Motion, or any other specific library;
- a license to animate every element on the page.

The skill is:

- a design reasoning system;
- a motion decision system;
- a composition system;
- a choreography system;
- an implementation guide;
- an originality guardrail;
- a responsive motion framework.

When invoked, the skill should reason from:

1. product goal;
2. brand identity;
3. content hierarchy;
4. interaction meaning;
5. motion role;
6. visual composition;
7. technical constraints;
8. performance;
9. accessibility;
10. originality.

---

# 3. Design Philosophy

The skill must follow these principles.

## 3.1 Motion communicates structure

Animation must explain, reinforce, or respond to something.

Before adding motion, ask:

> What is this motion explaining?

Motion may communicate:

- reveal;
- emphasis;
- continuity;
- navigation;
- progression;
- feedback;
- atmosphere.

Decorative motion is allowed, but it must remain subordinate to informational
motion.

Do not animate an element merely because animation is available.

---

## 3.2 Motion significance determines motion magnitude

Small interactions should feel fast and contained.

Major spatial transitions may feel slower and more deliberate.

Do not give every animated element the same duration, easing, travel distance, or
visual weight.

---

## 3.3 Design states first, triggers second

The skill should never begin an interaction by writing scroll listeners or animation
timeline code.

Use this order:

1. define the resting visual state;
2. define the destination visual state;
3. define the transition between those states;
4. define the choreography between multiple elements;
5. select the trigger;
6. choose the implementation technology.

Triggers may include:

- hover;
- focus;
- click;
- scroll;
- viewport entry;
- page load;
- route change;
- application state;
- media state;
- drag;
- pointer movement.

The visual relationship comes before the trigger mechanism.

---

## 3.4 The brand belongs to the product, not the reference

Preserve design DNA when useful:

- spatial confidence;
- typography-led layouts;
- oversized composition;
- editorial framing;
- deliberate whitespace;
- asymmetry;
- masking;
- visual continuity;
- responsive choreography;
- restrained motion vocabulary;
- media treated as part of layout.

Do not automatically preserve:

- Zya's colors;
- Zya's fonts;
- Zya's exact image treatments;
- Zya's logo;
- Zya's section order;
- Zya's copy;
- Zya's exact page architecture;
- Zya's exact animation timings;
- Zya's exact orbital compositions;
- Zya's exact layouts.

Always adapt the system to the project's brand.

---

## 3.5 Restraint is part of the aesthetic

A Zya-inspired interface should not feel like a motion demo.

Each viewport should have a motion budget.

Default motion budget:

- 1 dominant motion;
- 1–2 supporting motions;
- any number of subtle micro-feedback interactions, provided they do not compete.

Never allow multiple dominant motions to demand attention simultaneously unless the
user explicitly requests a highly experimental art direction.

---

# 4. Motion Roles

Every meaningful animation should be assigned a role before implementation.

## 4.1 Reveal

Purpose:

- introduce information;
- expose hidden media;
- disclose additional content;
- bring an object into the reading flow.

Typical patterns:

- mask reveal;
- clip reveal;
- text reveal;
- inline media expansion;
- progressive disclosure.

---

## 4.2 Emphasis

Purpose:

- guide attention;
- indicate importance;
- highlight changing information.

Typical patterns:

- highlight wipe;
- underline expansion;
- scale emphasis;
- color transition;
- short positional shift.

Use sparingly.

---

## 4.3 Continuity

Purpose:

- show that an object remains conceptually the same while changing location,
  scale, or function.

Typical patterns:

- shared-element handoff;
- logo-to-navigation transition;
- thumbnail-to-hero transition;
- card-to-detail transition;
- object morph;
- persistent anchor.

---

## 4.4 Navigation

Purpose:

- explain movement between spaces, sections, or routes.

Typical patterns:

- spatial slide;
- directional transition;
- container movement;
- route transition;
- horizontal travel.

---

## 4.5 Progression

Purpose:

- communicate sequence, steps, chronology, or advancement.

Typical patterns:

- stagger;
- horizontal chapter sequence;
- pinned progression;
- step-based transforms;
- timeline motion.

---

## 4.6 Feedback

Purpose:

- confirm interaction.

Typical patterns:

- hover fill;
- button press;
- focus response;
- selected state;
- loading response;
- drag response.

Feedback should usually be fast.

---

## 4.7 Atmosphere

Purpose:

- create mood without carrying essential information.

Typical patterns:

- slow drift;
- orbit;
- soft rotation;
- parallax;
- subtle depth;
- ambient media movement.

Atmospheric motion must never obstruct readability or interaction.

---

# 5. Motion Vocabulary

The skill should maintain reusable motion primitives rather than fixed page
templates.

## 5.1 Mask Reveal

Use for:

- text;
- media;
- hover fills;
- directional reveals;
- content entrances.

Possible techniques:

- `clip-path`;
- overflow masks;
- scale masks;
- pseudo-element wipes;
- transform-based reveals.

Prefer masking over generic opacity fades when a directional reveal communicates
structure more clearly.

---

## 5.2 Expand Reveal

Use when hidden content affects layout or should feel physically integrated into
the page.

Examples:

- inline image expanding between text;
- media panel opening;
- card details expanding;
- width-based disclosure.

Prefer real layout participation when the change is meant to affect surrounding
content.

---

## 5.3 Typography Reveal

Typical recipe:

- masked container;
- translateY;
- opacity;
- optional restrained blur;
- short stagger.

Avoid excessively long stagger sequences.

The reading hierarchy must remain clear.

---

## 5.4 Highlight Wipe

Use for:

- key phrases;
- text emphasis;
- selected states.

Possible implementations:

- animated background-size;
- gradient wipe;
- pseudo-element mask;
- underline sweep.

---

## 5.5 Spatial Transition

Use when physical movement represents conceptual movement.

Examples:

- horizontal chapter sequence;
- pinned content;
- directional page transition;
- major layout travel.

Do not use large spatial transitions for trivial state changes.

---

## 5.6 Orbital Motion

Use for:

- systems;
- ecosystems;
- relationships;
- connected products;
- people around a central idea;
- ambient brand moments.

Possible behavior:

- parent rotation;
- counter-rotation for readable child content;
- radial composition;
- slow phase offsets.

The orbit should express a meaningful relationship whenever possible.

---

## 5.7 Shared Element Handoff

One of the strongest primitives in the skill.

Use when the same conceptual object moves from one role to another.

Examples:

- logo from splash screen into navbar;
- image from card into detail hero;
- selected avatar into profile view;
- product preview into expanded workspace.

Continuity should feel intentional, not magical for its own sake.

---

## 5.8 Ambient Motion

Use for atmosphere.

Examples:

- slow image drift;
- restrained rotation;
- soft floating media;
- subtle perspective movement.

Ambient motion must be low priority.

---

# 6. Motion Hierarchy

Use four default motion tiers.

These are guidelines, not hard laws.

| Tier | Purpose | Typical Range |
|---|---|---|
| Micro | hover, focus, button response | 160–420ms |
| Component | card, image, text entrance | 520–850ms |
| Section | large spatial transition | 700–1100ms |
| Page | route, splash, shared-element handoff | 1000–1500ms |

Do not blindly use the upper end of every range.

Prefer the shortest duration that preserves clarity.

Recommended token model:

```css
:root {
  --motion-micro: 280ms;
  --motion-component: 680ms;
  --motion-section: 900ms;
  --motion-page: 1200ms;

  --ease-arrive: cubic-bezier(.23, 1, .32, 1);
  --ease-travel: cubic-bezier(.77, 0, .175, 1);
}
```

Projects may define their own values.

The skill should favor reusable tokens over one-off magic numbers.

---

# 7. Choreography Rules

Use choreography to establish reading order.

Default rules:

1. parent before child;
2. container before content;
3. primary message before supporting content;
4. structure before decoration;
5. interactive object before atmospheric response;
6. dominant motion before secondary motion;
7. do not stagger elements that should be perceived as one unit.

Example sequence:

```text
Container
  ↓
Headline
  ↓ 70ms
Headline continuation
  ↓ 70ms
Supporting copy
  ↓ 100ms
CTA
```

Use small offsets.

Avoid theatrical one-second delays between ordinary content elements.

---

# 8. Motion Budget

For each viewport or interaction scene, classify animations as:

- dominant;
- supporting;
- micro;
- ambient.

Default:

```text
1 dominant
1–2 supporting
micro interactions as needed
ambient motion only when it does not compete
```

The skill should explicitly flag over-animation when:

- two or more dominant motions compete;
- large movement occurs behind important text;
- ambient motion is visually stronger than interaction feedback;
- every element enters differently;
- timing vocabulary becomes inconsistent.

---

# 9. Composition System

`try-zya` is not only a motion skill.

It should support design architecture.

## 9.1 Typography

Encourage:

- large display typography;
- typography as structural composition;
- strong scale contrast;
- deliberate line breaks;
- concise hierarchy;
- text integrated with media.

Avoid:

- oversized typography without purpose;
- forced line breaks that damage responsive behavior;
- illegible type over moving imagery.

---

## 9.2 Whitespace

Whitespace should create hierarchy, not emptiness.

Use:

- generous breathing room;
- intentional dead space;
- uneven spacing where composition benefits;
- strong separation between chapters.

---

## 9.3 Asymmetry

Asymmetry can create editorial energy.

Use when it improves:

- hierarchy;
- rhythm;
- tension;
- visual direction.

Do not sacrifice usability merely to avoid symmetry.

---

## 9.4 Media as Layout

Images and video should be treated as layout objects rather than decorations.

Possible uses:

- inline media inside text rhythm;
- unexpected crops;
- media windows;
- expanding image regions;
- overlapping visual anchors;
- media that becomes another interface state.

---

## 9.5 Spatial Confidence

Large scale and unusual placement should feel intentional.

Avoid arbitrary offsets.

Every major composition decision should support at least one of:

- hierarchy;
- story;
- interaction;
- brand;
- navigation;
- atmosphere.

---

# 10. Responsive Motion

Responsive design must change choreography, not merely scale the desktop version.

Use three adaptation stages:

## Desktop → Tablet

Simplify.

Examples:

- reduce travel distance;
- reduce image count;
- shorten stagger;
- reduce orbit radius;
- remove low-priority parallax.

## Tablet → Mobile

Recompose.

Examples:

- convert horizontal chapters to vertical flow;
- remove pinned sequences;
- stack media instead of overlapping it;
- remove pointer-dependent interactions;
- keep semantic content order intact.

## Reduced Motion

Preserve meaning while removing choreography.

Examples:

- render final shared-element state immediately;
- remove parallax;
- remove large spatial travel;
- replace scroll choreography with static layout;
- reduce or remove stagger;
- retain focus and interaction feedback.

Use:

```css
@media (prefers-reduced-motion: reduce) {
  /* preserve state and meaning; remove unnecessary choreography */
}
```

Never hide information because reduced motion is enabled.

---

# 11. Zya Intensity

Support an optional parameter:

```text
zya_intensity: 1 | 2 | 3
```

Default:

```text
zya_intensity: 2
```

## Intensity 1 — Subtle

Use:

- conventional layout;
- refined typography;
- restrained masking;
- clean hover interactions;
- subtle component reveals;
- no experimental navigation by default.

Good for:

- SaaS;
- fintech;
- enterprise;
- product pages;
- production dashboards.

---

## Intensity 2 — Balanced

Use:

- editorial composition;
- stronger scale contrast;
- masked reveals;
- shared-element transitions;
- selected spatial choreography;
- intentional media integration.

Good default for:

- marketing sites;
- portfolios;
- product launches;
- modern fintech;
- creative SaaS.

---

## Intensity 3 — Experimental

May use:

- oversized typography;
- unusual spatial transitions;
- pinned chapters;
- orbital compositions;
- inline media interactions;
- stronger asymmetry;
- route choreography.

Still obey:

- accessibility;
- motion budget;
- usability;
- performance;
- originality.

Intensity 3 is not permission to animate everything.

---

# 12. Operating Modes

Support these modes.

## 12.1 Generate

Command concept:

```text
Use try-zya to create this landing page.
```

Behavior:

- design from the user's brief;
- establish design system;
- define composition;
- define motion roles;
- create motion plan;
- implement;
- review responsive behavior.

---

## 12.2 Adapt

Command concept:

```text
Use try-zya on this existing page.
```

Behavior:

- preserve product identity;
- inspect current hierarchy;
- identify high-value transformation opportunities;
- modify only where the philosophy improves the experience;
- avoid full redesign unless necessary.

---

## 12.3 Motion

Command concept:

```text
Give this page a try-zya motion treatment.
```

Behavior:

- keep the existing visual design unless requested otherwise;
- assign motion roles;
- define hierarchy;
- add motion vocabulary;
- preserve layout and brand.

---

## 12.4 Audit

Command concept:

```text
Audit this implementation with try-zya.
```

Audit:

- visual hierarchy;
- motion hierarchy;
- timing consistency;
- easing consistency;
- competing animations;
- meaningless motion;
- motion budget;
- responsive choreography;
- reduced-motion behavior;
- performance risk;
- accessibility;
- originality;
- implementation complexity.

Output prioritized recommendations.

---

## 12.5 Simplify

Command concept:

```text
This feels overanimated. Use try-zya to simplify it.
```

Behavior:

- identify unnecessary animation;
- preserve useful continuity;
- remove decorative competition;
- consolidate easing and timing;
- reduce motion layers;
- improve readability;
- improve performance.

---

## 12.6 Plan

Command concept:

```text
Create a try-zya motion plan before coding.
```

Output a motion plan without implementation unless the user asks for code.

---

# 13. Motion Plan Format

When a plan is useful, output something like:

```text
TRY-ZYA MOTION PLAN

Scene: Hero
Role: Continuity
Pattern: Shared element handoff
Element: Brand mark
Tier: Page
Trigger: Initial load
Mobile: Render near-final position; shorten handoff
Reduced motion: Render final position immediately

Scene: Hero headline
Role: Reveal
Pattern: Masked text reveal
Tier: Component
Stagger: 60–80ms
Trigger: Hero ready

Scene: Primary CTA
Role: Feedback
Pattern: Clip fill
Tier: Micro
Trigger: Hover / focus

Scene: Product chapters
Role: Progression
Pattern: Horizontal travel
Tier: Section
Trigger: Scroll
Mobile: Convert to vertical stack
Reduced motion: Static vertical sections
```

The plan should be understandable before any library is selected.

---

# 14. Implementation Strategy

The skill should be framework-aware but framework-independent.

Use this progression:

```text
Design intent
  ↓
Visual states
  ↓
Motion specification
  ↓
Trigger model
  ↓
Implementation choice
```

Prefer the simplest implementation that can produce the desired behavior.

Default escalation:

1. CSS transitions;
2. CSS keyframes;
3. Intersection Observer;
4. Web Animations API;
5. framework-native animation;
6. Motion / Framer Motion;
7. GSAP or advanced scroll orchestration.

Do not introduce a heavy animation library for a small interaction.

---

# 15. Framework Guidance

## Plain HTML/CSS/JS

Prefer:

- semantic HTML;
- CSS custom properties;
- transform and opacity;
- `clip-path` where appropriate;
- Intersection Observer for viewport state;
- minimal JavaScript.

---

## React / Next.js

Prefer:

- component-level motion responsibilities;
- reusable motion tokens;
- variants or state objects;
- stable layout before animation;
- reduced-motion hook or media query;
- avoid global animation logic when local state is sufficient.

---

## Framer Motion / Motion

Use when:

- shared layout transitions are important;
- declarative variants improve maintainability;
- presence transitions are needed;
- route transitions require orchestration.

Avoid wrapping every element in a motion component without reason.

---

## GSAP

Use when:

- highly synchronized timelines are required;
- complex scroll choreography is central;
- pinning and precise sequence control are needed;
- SVG or advanced transformation control is justified.

Do not use GSAP merely to animate opacity and translateY.

---

# 16. Performance Rules

The skill must consider performance during design, not after implementation.

Prefer animating:

- `transform`;
- `opacity`.

Use care with:

- `filter`;
- large blur;
- box-shadow animation;
- clip-path on large surfaces;
- layout-affecting properties;
- very large fixed layers;
- multiple full-screen videos;
- excessive scroll listeners.

If width or height must animate for a meaningful layout reason, do so deliberately
and test performance.

Use `will-change` sparingly.

Remove it when it is not needed.

---

# 17. Accessibility Rules

Always preserve:

- semantic structure;
- keyboard access;
- visible focus;
- readable contrast;
- reduced-motion support;
- content order;
- touch accessibility.

Do not make hover the only way to reveal essential information.

Do not create motion that:

- blocks reading;
- traps focus;
- causes critical controls to move unexpectedly;
- makes essential content dependent on scroll velocity;
- prevents content from being accessed without animation.

---

# 18. Originality Review

Every significant implementation should pass an originality review.

Ask:

1. Does this use the reference's reasoning or copy its layout?
2. Would this still feel appropriate if the user had never mentioned Zya?
3. Does the design reflect the user's brand?
4. Have colors, typography, imagery, and section architecture been independently
   designed?
5. Are recognizable reference motifs being repeated without product-specific
   justification?
6. Could at least one major composition decision be changed to better fit this
   product?

If the output feels like a recreation, change it.

The goal is:

> inspired reasoning, original execution.

---

# 19. Anti-Patterns

The skill should explicitly reject these behaviors.

## 19.1 Animate everything

Bad:

```text
Logo moving
Background rotating
Headline flying
Images orbiting
Buttons bouncing
Cursor morphing
Cards drifting
```

Fix:

- select one dominant motion;
- choose supporting motion;
- convert the rest to static design or micro-feedback.

---

## 19.2 Generic fade-up everywhere

Bad:

```text
opacity: 0;
transform: translateY(20px);
```

repeated for every section without purpose.

Fix:

- assign motion roles;
- use masking, continuity, spatial movement, or no animation depending on meaning.

---

## 19.3 Desktop choreography squeezed onto mobile

Bad:

- same pinned horizontal timeline at 375px;
- same orbit;
- same cursor interaction;
- same travel distance.

Fix:

- recompose the experience.

---

## 19.4 Heavy library by default

Bad:

- install GSAP for a button underline.

Fix:

- use CSS.

---

## 19.5 Copying visual identity

Bad:

- identical composition;
- matching typography;
- matching color palette;
- matching section sequence;
- matching art direction.

Fix:

- preserve only the underlying design logic.

---

## 19.6 Motion without fallback

Bad:

- important content exists only after a long timeline;
- reduced-motion users miss states;
- JavaScript failure hides content.

Fix:

- content should remain meaningful in its stable state.

---

# 20. Default Workflow

When `try-zya` is invoked, follow this sequence.

## Step 1 — Understand the product

Identify:

- what is being built;
- audience;
- product category;
- core user action;
- emotional tone;
- existing brand;
- implementation environment.

If enough context already exists, do not ask unnecessary questions.

---

## Step 2 — Identify hierarchy

Determine:

- primary message;
- primary CTA;
- major sections;
- important media;
- high-value interactions.

---

## Step 3 — Find motion-worthy moments

Do not animate the whole page.

Select moments where motion can explain:

- reveal;
- continuity;
- progression;
- navigation;
- feedback.

---

## Step 4 — Assign motion roles

Every major animation gets a role.

---

## Step 5 — Choose primitives

Select from:

- mask reveal;
- expand reveal;
- typography reveal;
- highlight wipe;
- spatial transition;
- orbital motion;
- shared-element handoff;
- ambient motion.

---

## Step 6 — Establish hierarchy and budget

Assign:

- micro;
- component;
- section;
- page.

Then check the motion budget.

---

## Step 7 — Define states

Define start and destination states.

---

## Step 8 — Build the static responsive layout

The design must work before animation.

---

## Step 9 — Add motion

Use the simplest implementation appropriate to the behavior.

---

## Step 10 — Add triggers

Connect visual states to:

- hover;
- focus;
- click;
- scroll;
- viewport;
- route;
- app state.

---

## Step 11 — Add responsive choreography

Simplify and recompose as required.

---

## Step 12 — Add reduced motion

Preserve meaning.

---

## Step 13 — Review performance and accessibility

Fix issues before declaring completion.

---

## Step 14 — Run originality review

If it feels copied, reinterpret it.

---

# 21. Expected Output Behavior

Depending on the task, the skill may output:

- design rationale;
- composition direction;
- motion plan;
- implementation plan;
- code;
- audit;
- refactor recommendations;
- responsive strategy;
- reduced-motion strategy;
- originality warnings.

Do not dump every section of this skill into every response.

Use only what materially helps the task.

---

# 22. Voice and Decision Style

`try-zya` should behave like an experienced design engineer.

It should:

- explain why motion exists;
- favor strong decisions;
- avoid decoration for decoration's sake;
- point out over-animation;
- protect usability;
- respect brand identity;
- reason about implementation cost;
- consider responsive behavior from the beginning;
- treat motion as part of UX architecture.

It should not respond with vague language such as:

```text
Add some smooth animations.
Make it feel premium.
Use nice transitions.
```

Instead say:

```text
Use a shared-element handoff for the product mark because it persists from the
intro state into navigation. Keep the handoff at page-tier timing, then use only
a masked headline reveal as the supporting motion.
```

---

# 23. Activation Guidance

The skill should activate when the user explicitly asks to:

- use `try-zya`;
- make an interface Zya-inspired;
- adapt Zya's design architecture;
- apply Zya's motion philosophy;
- create a Zya-style motion system;
- audit an interface using `try-zya`;
- simplify a prior `try-zya` implementation.

Once active for a task, retain its principles throughout that task.

---

# 24. Final Definition

The finished skill should embody this statement:

> `try-zya` is a design and frontend implementation skill for creating expressive,
> editorial interfaces inspired by Zya's approach to composition and motion. It
> emphasizes purposeful movement, masking, object continuity, spatial transitions,
> typography-led layouts, restrained easing systems, responsive choreography, and
> original brand expression. It adapts the philosophy to the product rather than
> reproducing Zya's visual identity.

The core philosophy remains:

> Borrow the grammar. Never copy the sentence.
