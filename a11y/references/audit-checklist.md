# Accessibility audit checklist

Use this as a routing aid, not as proof of conformance. The A11Y Project states that its checklist covers many, but not all, Level A and AA concerns and does not guarantee accessibility.

## Audit sequence

### Content and global code

- Use clear language and descriptive link, button, and label text.
- Set the document language and a unique page title.
- Preserve zoom; avoid unexpected autofocus and inaccessible time limits.
- Validate HTML and check landmark and reading order.

### Keyboard and focus

- Reach and operate every interactive element without a pointer.
- Keep focus order consistent with visual and logical order.
- Show a clearly visible focus indicator.
- Exclude hidden and inactive controls from navigation.
- Provide bypass mechanisms for repeated content.

### Images and complex visuals

- Give every image an appropriate text alternative.
- Use empty alt text for decorative images.
- Describe the purpose and relevant data of charts, graphs, diagrams, and maps in nearby text or a structured alternative.
- Avoid repeating adjacent text in alt text.

### Structure, controls, and tables

- Use headings to introduce sections and preserve a coherent hierarchy.
- Use links for navigation and buttons for actions.
- Give controls unique accessible names that communicate purpose.
- Use native tables only for tabular data, with captions and correctly associated headers.

### Forms

- Provide persistent programmatic labels and group related controls.
- Use appropriate input types and autocomplete tokens.
- Connect instructions and errors to their fields.
- Make errors specific, discoverable, and recoverable; do not rely on color alone.
- Move or announce focus deliberately after validation when needed.

### Media and motion

- Provide accurate captions for video and transcripts for audio.
- Provide audio description or an equivalent when important visual information is not conveyed in audio.
- Make playback controls keyboard accessible.
- Prevent seizure-triggering flashes and honor `prefers-reduced-motion`.
- Give users control over auto-playing or continuously moving content.

### Appearance, contrast, and adaptation

- Verify text contrast, non-text contrast, focus contrast, and text over imagery.
- Test 200% zoom and narrow-width reflow without lost content or two-dimensional scrolling except where essential.
- Check text-spacing overrides and high-contrast or forced-colors modes.
- Do not use color or sensory location as the only cue.

### Mobile and touch

- Support orientation changes unless one orientation is essential.
- Provide sufficiently large and separated targets.
- Avoid interactions that require precise gestures, dragging, or device motion without alternatives.

## Evidence levels

- **Confirmed:** Reproduced in the rendered experience or demonstrated by reliable static evidence.
- **Likely:** Strong code or design evidence, but runtime or assistive-technology validation remains.
- **Needs manual test:** Cannot be decided by automation or artifact inspection alone.

## Suggested finding format

```text
[Severity] Concise barrier title
Affected task/users: ...
Evidence: ...
How to reproduce: ...
Standard: WCAG x.x.x, Level A/AA (when verified)
Remediation: ...
Verify: ...
```

Prioritize blockers affecting core tasks, then serious friction, then enhancements. Treat severity as contextual: frequency, reach, recoverability, and business-critical task impact all matter.

## Primary references

- The A11Y Project checklist: https://www.a11yproject.com/checklist/
- The A11Y Project resources: https://www.a11yproject.com/resources/
- WCAG overview and current versions: https://www.w3.org/WAI/standards-guidelines/wcag/
- WCAG techniques: https://www.w3.org/WAI/WCAG22/Techniques/
- WAI-ARIA Authoring Practices: https://www.w3.org/WAI/ARIA/apg/
- Accessible Name and Description Computation: https://www.w3.org/TR/accname-1.2/
