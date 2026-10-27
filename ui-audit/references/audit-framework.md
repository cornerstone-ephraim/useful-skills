# UI audit framework

Use only the categories relevant to the selected surface and primary task.

## Decision context

- What job is the user completing?
- Which outcome matters most: velocity, efficiency, accuracy, trust, comprehension, or differentiated experience?
- What institutional knowledge, familiar conventions, research, analytics, and technical constraints govern the decision?
- Which existing product pattern is the closest valid exemplar?

## Visual hierarchy

- Is the primary action or information obvious at the relevant moment?
- Does visual weight follow task priority?
- Do heading levels, type scale, color, whitespace, and placement create a clear reading path?
- Does proximity communicate grouping without relying on decoration?
- Are competing calls to action intentionally ranked?

## Visual system

- Resolve spacing, typography, color, radius, border, shadow, icon, and motion values to their owners.
- Check consistency across comparable states and sibling variants.
- Flag one-off values only when a binding token or direct contradiction proves the correction.
- Check whether decoration communicates useful structure or creates noise.

## Navigation and information architecture

- Can users identify their current location and available next destinations?
- Are labels concrete, predictable, and consistent?
- Does navigation reflect task frequency and information relationships?
- Are search, filters, breadcrumbs, tabs, pagination, and back behavior appropriate to the content model?
- Does responsive navigation preserve priority and orientation?

## Cognitive load and disclosure

- Is information chunked around meaningful user decisions?
- Is complexity revealed when needed without hiding essential context?
- Are defaults safe and useful?
- Are choices distinct, limited, and ordered?
- Do forms and workflows preserve context across steps?

## Affordance and feedback

- Do interactive elements look and behave consistently?
- Does every consequential action provide timely feedback?
- Are loading, empty, error, success, disabled, selected, hover, focus, and destructive states designed?
- Can users prevent, understand, and recover from errors?
- Are irreversible actions clearly distinguished and confirmed proportionately?

## Content and trust

- Does copy describe actions and outcomes in the user's language?
- Are claims supported and uncertainty communicated?
- Are trust signals relevant, specific, and placed near the decision they support?
- Are testimonials, ratings, badges, and social proof authentic and useful rather than decorative?
- Do empty states explain what happened and offer an appropriate next action?

## Onboarding and personalization

- Does onboarding help users complete a real first task rather than tour every feature?
- Are tips contextual, dismissible, and recoverable?
- Does personalization reduce work without creating surprise or loss of control?
- Are localization, content expansion, date/number formats, and bidirectional layouts considered when relevant?

## Responsive presentation

- Inspect actual breakpoints and component variants used by the surface.
- Verify priority, grouping, content order, density, and actions at narrow and wide sizes.
- Distinguish deliberate responsive changes from accidental inconsistency.
- Do not infer mobile quality solely from the presence of media queries.

## Boundary routing

- Route WCAG, semantics, ARIA, keyboard, focus, screen-reader, contrast, reflow, media-alternative, and assistive-technology findings to `$a11y`.
- Exclude functional bugs, broken data, performance, security, architecture, and SEO unless explicitly requested or governed by a product-specific UI contract.

## Evidence hierarchy

Prefer evidence in this order when applicable:

1. Current, accepted product decisions and user research.
2. Rendered behavior and direct contradictions within the same user task.
3. Runtime-linked design-system owners and established exemplars.
4. Analytics or usability evidence with understood context.
5. Relevant external research and familiar platform conventions.
6. General heuristics, used only to generate questions or candidates.

Never convert a lower-level heuristic into a finding when stronger local evidence contradicts it.
