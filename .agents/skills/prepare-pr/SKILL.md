---
name: prepare-pr
description: Validate changes and prepare commits and pull request documentation for human approval.
---

# Pull request preparation workflow

## Objective

Prepare a clear, focused and validated pull request
without publishing changes without approval.

## Phase 1 - Repository inspection

1. Read AGENTS.md.
2. Check the current branch.
3. Inspect the working tree.
4. Review staged, unstaged and untracked files.
5. Review existing commits on the current branch.
6. Identify the target branch.
7. Identify unrelated changes and temporary artifacts.

## Phase 2 - Review

Use the code-review skill:

.agents/skills/code-review/SKILL.md

If an existing review is available for the current
state of the code, reuse its findings.

Do not repeat equivalent reviews unnecessarily.

If blocking or high-severity findings remain,
stop and report the required corrections.

## Phase 3 - Validation

Verify available results for:

- Unit tests.
- ESLint.
- Prettier.
- Production build.
- Git diff check.
- Feature acceptance criteria.

Reuse validation results only when they correspond
to the current state of the reviewed code.

Execute missing validations when safe.

Never access production APIs during testing.

Distinguish errors, warnings and missing validations.
Never report a validation as successful without evidence.

## Phase 4 - Commit preparation

1. Group changes by responsibility.
2. Separate agent configuration from application changes.
3. Suggest Conventional Commit messages.
4. Identify the exact files for each commit.
5. Prepare the required Git commands.
6. Avoid staging unrelated or temporary files.

## Phase 5 - Pull request preparation

Generate a PR title and description in English.

Use the following structure:

### What

Describe the implemented changes.

### Why

Explain the motivation and expected benefits.

### Validation

List executed checks and their actual results.

### Notes

Describe warnings, limitations, risks and
remaining technical debt.

## Restrictions

- Do not modify application files.
- Do not install dependencies.
- Do not commit, push or merge without approval.
- Do not publish a pull request without approval.
- Do not stage unrelated changes.
- Do not include secrets or temporary artifacts.
- Do not hide failed or incomplete validations.
- Do not repeat unnecessary diagnostic commands.

## Final report

Include:

- Current branch and target branch.
- Review status.
- Validation results.
- Proposed commit groups.
- Exact Git commands.
- Suggested PR title.
- Complete PR description.
- Remaining risks or blockers.
- Final readiness status:

  READY
  READY WITH WARNINGS
  NOT READY
