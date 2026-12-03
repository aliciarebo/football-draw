---
name: implement-feature
description: Plan, implement and validate Angular features using existing project architecture and specialized skills.
---

# Feature implementation workflow

## Objective

Deliver maintainable and tested functionality
that satisfies the developer's requirements.

## Phase 1 - Analysis

1. Read AGENTS.md.
2. Check the current branch and working tree.
3. Analyze the feature requirements.
4. Inspect relevant files and dependencies.
5. Define acceptance criteria.
6. Identify potential risks and edge cases.

## Phase 2 - Planning

1. Propose an implementation plan.
2. Identify files to create or modify.
3. Define required tests.
4. Request clarification if essential requirements
   are missing.
5. Obtain approval before implementing the plan.

## Phase 3 - Implementation

1. Follow existing architectural patterns.
2. Implement the smallest necessary solution.
3. Reuse existing components and services.
4. Preserve strict TypeScript typing.
5. Avoid unrelated changes.

## Phase 4 - Testing

Use the generate-tests skill:

.agents/skills/generate-tests/SKILL.md

Follow its workflow to create and validate
the required unit tests.

## Phase 5 - Error handling

If implementation or validation fails,
use the fix-bug skill:

.agents/skills/fix-bug/SKILL.md

Investigate the root cause before applying fixes.
Respect its safety restrictions and retry limits.

## Phase 6 - Final validation

1. Run relevant unit tests.
2. Run the complete suite if safe.
3. Validate lint and formatting.
4. Build the application.
5. Review the final git diff.
6. Verify all acceptance criteria.

## Restrictions

- Never use explicit any.
- Never access production APIs during testing.
- Do not install dependencies without approval.
- Do not change API contracts without approval.
- Do not introduce unnecessary abstractions.
- Do not commit, push or merge.
- Stop and report unresolved blockers.

## Final report

Include:

- Implemented functionality.
- Acceptance criteria and their status.
- Modified files.
- Technical decisions.
- Skills used.
- Tests and validation results.
- Remaining risks or blockers.
- Suggested commit and PR description.
