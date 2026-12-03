---
name: fix-bug
description: Investigate, reproduce and fix bugs with regression tests and validation.
---

# Bug fixing workflow

## Objective

Identify and resolve the root cause of a bug
without introducing regressions.

## Workflow

1. Read AGENTS.md.
2. Check the current branch and working tree.
3. Understand the reported problem.
4. Inspect relevant implementation and tests.
5. Verify that reproduction is safe.
6. Reproduce the issue when possible.
7. Identify the root cause.
8. Propose the smallest appropriate solution.
9. Add a regression test when applicable.
10. Implement the fix.
11. Execute relevant tests.
12. Analyze failures and correct them.
13. Validate lint, formatting and compilation.
14. Review the final git diff.
15. Generate a final report.

## Decision rules

- Distinguish application bugs from test setup errors.
- Fix test configuration when the implementation
  behaves correctly.
- Fix implementation only when evidence demonstrates
  incorrect application behavior.
- Do not hide symptoms instead of fixing root causes.
- Do not weaken assertions to make tests pass.
- Stop after three unsuccessful correction attempts.

## Simplicity and efficiency

- Prefer existing project tools and testing utilities.
- Use standard Angular and Vitest testing patterns.
- Prefer mocks and dependency isolation over custom
  diagnostic infrastructure.
- Avoid creating temporary scripts unless necessary.
- Explain why additional infrastructure is required
  before introducing it.
- Avoid repeatedly executing equivalent diagnostics.
- Group validation commands when safe and practical.
- Request only the minimum permissions required.
- Clean up temporary diagnostic files.
- If a historical failure cannot be reproduced,
  distinguish confirmed facts from hypotheses.
- Do not overengineer solutions.
- Prefer the simplest solution supported by evidence.

## Restrictions

- Never use explicit any.
- Never access production APIs during testing.
- Do not modify unrelated functionality.
- Do not install dependencies without approval.
- Do not change API contracts without approval.
- Do not commit or push changes.

## Final report

Include:

- Reported problem.
- Root cause and supporting evidence.
- Reproduction steps.
- Implemented solution.
- Modified files.
- Regression tests.
- Validation results.
- Remaining risks.
- Suggested commit message.
