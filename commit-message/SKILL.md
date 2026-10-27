---
name: commit-message
description: Create, review, or improve Conventional Commit messages, commit bodies, PR titles, PR descriptions, and branch names from a git diff, staged changes, or a described change set. Use when the user asks for a commit message, conventional commit, PR title, PR description, branch name, changelog-style summary, or asks to commit changes using Conventional Commits.
---

# Commit Message

Generate clear Conventional Commit output from actual changes, using the official Conventional Commits 1.0.0 specification and qoomon's opinionated cheatsheet as the house style.

Primary sources:

- Conventional Commits 1.0.0: https://www.conventionalcommits.org/en/v1.0.0/
- qoomon Conventional Commits Cheatsheet: https://gist.github.com/qoomon/5dfcdf8eec66a051ecd85625518cfd13

## Workflow

### 1. Inspect the change set

- Prefer `git diff --stat`, `git diff`, `git diff --cached --stat`, and `git diff --cached` over guessing from conversation.
- If the user asks to commit, check staged and unstaged changes separately.
- Do not stage, commit, amend, or push unless the user explicitly asks.
- Do not include unrelated existing work in the message unless it is part of the requested commit.
- If the diff contains multiple unrelated concerns, recommend splitting commits before producing a single broad message.

### 2. Choose the type

Use the smallest accurate type:

- `feat`: adds, adjusts, or removes user-facing/API functionality.
- `fix`: fixes a bug in user-facing/API behavior.
- `perf`: improves performance without changing behavior.
- `refactor`: restructures code without changing user-facing/API behavior.
- `test`: adds or corrects tests.
- `docs`: documentation-only changes.
- `style`: formatting/code style only, with no behavior change.
- `build`: dependencies, build tooling, packaging, or project version changes.
- `ci`: CI workflow or automation changes.
- `ops`: deployment, infrastructure, monitoring, backups, or operational scripts.
- `chore`: maintenance tasks that do not fit the above.
- `revert`: reverts previous changes; prefer the default git revert message when appropriate.

If both `feat`/`fix` and a supporting refactor/test are in one coherent change, choose the user-visible type and describe the full scope in the body.

### 3. Choose the scope

- Scope is optional and should be a noun naming the changed area, e.g. `auth`, `forms`, `cms`, `seo`, `header`, `booking`.
- Prefer a project-local folder, feature, package, route, or domain.
- Do not use issue IDs as scopes.
- Omit scope when the change spans multiple areas and a scope would be misleading.

### 4. Write the subject

Format:

```text
<type>[optional scope][optional !]: <description>
```

Rules:

- Use imperative, present tense: `add`, `fix`, `remove`, not `added`, `fixed`, `removes`.
- Keep the description concise, lower-case at the start unless it is a proper noun.
- Do not end the subject with a period.
- Prefer one specific outcome over a vague bucket, e.g. `fix contact form validation` instead of `update forms`.

### 5. Add body and footer when useful

- Add a body when the subject alone cannot explain the motivation, impact, or grouped changes.
- Body starts after one blank line.
- Use bullets only when they make the change easier to scan.
- Add footers after one blank line from the body.
- Use trailer-style footers such as `Closes #123`, `Refs #123`, `Reviewed-by: Name`.
- For breaking changes, use `!` before `:` and/or a `BREAKING CHANGE:` footer.

Breaking changes:

```text
feat(api)!: remove legacy admission endpoint

BREAKING CHANGE: clients must use /api/admissions instead of /api/applications.
```

## Output patterns

### User asks for "commit message"

Return:

```text
type(scope): concise subject

- optional body bullet
- optional body bullet
```

Omit the body when unnecessary.

### User asks for "full commit message"

Return a complete subject, body, and any footer. Make it ready to paste into a commit dialog.

### User asks to actually commit

1. Inspect staged and unstaged changes.
2. If nothing is staged, ask before staging files unless the user clearly asked to commit all current changes.
3. Run relevant lightweight checks only if appropriate for the change and user intent.
4. Commit non-interactively with the final message.
5. Report the commit hash and validation status.

### User asks for PR title and description

- PR title should usually be the same Conventional Commit subject or a slightly clearer variant.
- PR description should include summary and tests/validation.
- Avoid overstating behavior not shown in the diff.

### User asks for branch name

Use:

```text
codex/<type>-<short-kebab-summary>
```

Keep it short, e.g. `codex/fix-booking-validation`.

## Quality checklist

Before finalizing:

- Does the type match the main user-visible or code-level intent?
- Is the scope accurate and not too clever?
- Is the subject imperative, present tense, lower-case, and period-free?
- Is a body needed to explain grouped changes?
- Is a breaking change marked with `!` or `BREAKING CHANGE:`?
- Did you avoid mentioning files that are unrelated or not included?
- Did you avoid claiming tests passed unless they actually ran?

## Reference

For examples, type-selection nuance, and copy/paste templates, read [`references/usage-guide.md`](references/usage-guide.md).
