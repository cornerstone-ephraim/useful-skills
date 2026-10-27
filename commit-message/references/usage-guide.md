# Commit Message Skill Usage Guide

Use this guide when `$commit-message` is invoked or when a user asks for commit, PR, or branch wording.

## Inputs To Prefer

Best inputs, in order:

1. Staged diff: `git diff --cached --stat` and `git diff --cached`.
2. Current worktree diff: `git diff --stat` and `git diff`.
3. A user-written change summary.
4. Conversation context, only when the code is unavailable.

If the diff and user summary disagree, trust the diff for what changed and use the user summary for intent.

## Subject Templates

```text
feat(scope): add thing
fix(scope): prevent broken behavior
perf(scope): reduce expensive work
refactor(scope): split mixed responsibility
test(scope): cover behavior
docs(scope): document process
build(scope): update dependency
ci(scope): update deployment workflow
ops(scope): adjust production config
chore(scope): clean unused files
```

## Type Selection Examples

- New form flow, new page, new CMS field used by users: `feat`.
- Broken form validation, wrong route, image not showing, event banner visibility bug: `fix`.
- Smaller bundle, faster LCP, lower image transfer, less client JS: `perf`.
- Moving validation from components to `lib`, splitting a header into smaller components: `refactor`.
- Playwright test added for booking/contact forms: `test`.
- README, TODO, project handover docs: `docs`.
- Next config, dependency, build script: `build`.
- GitHub Actions, deployment checks: `ci`.
- Vercel/domain/DNS/deploy script changes: `ops`.
- `.gitignore`, file cleanup, repository housekeeping: `chore`.

When a change improves performance through a refactor, prefer `perf` if the performance outcome is the point; prefer `refactor` if maintainability is the point.

## Scope Examples

Good scopes:

- `forms`
- `booking`
- `contact`
- `cms`
- `seo`
- `header`
- `footer`
- `events`
- `home`
- `images`
- `tests`

Avoid:

- Issue IDs such as `MES-123`.
- Very broad scopes such as `app` unless the change truly spans the whole app.
- Cute or ambiguous scopes.

## Body Guidelines

Use a body when:

- The change has multiple meaningful parts.
- The motivation matters.
- The subject would become too long.
- Tests or migration notes are helpful.
- There is a breaking change.

Example:

```text
refactor(forms): separate validation and submit behavior

- move contact and consultation validation into pure helpers
- isolate invalid-field focus and shake state in a shared hook
- keep field components focused on rendering
```

## Footer Guidelines

Use footers for traceable metadata:

```text
Closes #123
Refs #456
Reviewed-by: Ada Lovelace
BREAKING CHANGE: authentication now requires a verified workspace.
```

`BREAKING CHANGE:` must be uppercase and must include a description.

## PR Description Template

```markdown
## Summary
- ...
- ...

## Validation
- `bun run lint`
- `bun run build`
- Not run: ...
```

Only list validation that actually ran. If the user asks for a PR description before validation, use:

```markdown
## Validation
- Not run (not requested).
```

## Commit Command Template

For a multi-line commit, prefer a message file or multiple `-m` flags:

```bash
git commit -m "refactor(forms): separate validation and submit behavior" \
  -m "- move validation into pure helpers
- isolate invalid-field state in a shared hook
- keep controls focused on rendering"
```

If the environment has quoting risks, write the commit message to a temporary file and use `git commit -F`.

