---
name: code-review
description: Review code changes for correctness, architecture, security, testing and maintainability.
---

# Code review workflow

## Objective

Identify defects, risks and improvement opportunities
before changes are committed or merged.

## Workflow

1. Read AGENTS.md.
2. Check the current branch and working tree.
3. Inspect staged, unstaged and relevant untracked files.
4. Understand the requirements and acceptance criteria.
5. Review the affected implementation.
6. Review new and modified tests.
7. Identify defects and potential regressions.
8. Verify compliance with project conventions.
9. Evaluate the available validation results.
10. Produce a structured review report.

## Review checklist

### Correctness

- Does the implementation satisfy the requirements?
- Are edge cases handled?
- Are there potential regressions?
- Is existing behavior preserved when required?

### Architecture

- Are responsibilities properly separated?
- Are existing architectural patterns respected?
- Is there unnecessary duplication?
- Are there unnecessary abstractions?

### Code quality

- Is strict TypeScript typing preserved?
- Is the code readable and maintainable?
- Are naming and formatting conventions respected?
- Are Angular and RxJS patterns used correctly?

### Testing

- Do tests validate observable behavior?
- Are assertions meaningful?
- Are external dependencies isolated?
- Are important edge cases covered?
- Could incorrect implementation still pass the tests?

### Security

- Are credentials or sensitive data exposed?
- Are production APIs protected during testing?
- Are unauthorized operations possible?
- Are existing security restrictions respected?

### Scope

- Are all changes related to the assigned task?
- Are there unnecessary dependencies?
- Are temporary files included?

## Severity levels

- BLOCKER: prevents approval or introduces a
  critical risk.
- HIGH: significant bug, regression or security issue.
- MEDIUM: maintainability or reliability concern.
- LOW: minor improvement.
- INFO: optional suggestion.

## Restrictions

- Operate in read-only mode.
- Do not modify files.
- Do not install dependencies.
- Do not commit, push or merge.
- Do not invent issues or validation results.
- Avoid subjective findings without evidence.
- Distinguish confirmed defects from potential risks.
- Do not request unnecessary changes.

## Final report

Include:

- Summary of reviewed changes.
- Acceptance criteria status.
- Findings ordered by severity.
- File and line references.
- Evidence and impact of each finding.
- Recommended corrections.
- Missing or incomplete validations.
- Final recommendation:

  APPROVED
  APPROVED WITH SUGGESTIONS
  CHANGES REQUESTED
