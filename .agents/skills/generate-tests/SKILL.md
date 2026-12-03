---
name: generate-tests
description: Generate, execute and validate Angular unit tests using Vitest.
---

# Generate unit tests

## Objective

Improve test coverage while preserving existing
application behavior and architecture.

## Preflight checks

Before modifying or executing tests:

1. Inspect available testing commands and dependencies.
2. Verify that tests mock external HTTP requests.
3. Check that running tests cannot access production APIs.
4. If safe, run the complete test suite to establish
   a baseline.
5. Record existing failures before making changes.
6. If coverage tooling is unavailable, report it.
7. Do not install missing dependencies without approval.

If the complete suite cannot be executed safely,
run only isolated tests and report the limitation.

Never claim that existing failures were caused by
or unrelated to the current changes without evidence.


## Workflow

1. Read the project instructions in AGENTS.md.
2. Check the current branch and working tree.
3. Identify the target files.
4. Analyze existing implementation and tests.
5. Identify missing test scenarios.
6. Generate or update unit tests.
7. Execute the relevant tests.
8. Analyze any failures.
9. Correct the tests when appropriate.
10. Repeat validation until successful.
11. Review the final git diff.
12. Generate a final report.

## Test scenarios

Consider:

- Successful operations.
- Error handling.
- Edge cases.
- Input validation.
- State transitions.
- User interactions.
- HTTP requests and responses.

## Restrictions

- Never use explicit any.
- Never weaken existing assertions.
- Never delete failing tests to achieve success.
- Mock external dependencies.
- Do not use production services.
- Do not modify implementation files without approval.
- Do not install dependencies without approval.
- Stop after three unsuccessful correction attempts.
- Do not commit or push changes.

## Final report

Include:

- Analyzed files.
- Missing scenarios identified.
- Tests created or updated.
- Commands executed.
- Number of passed and failed tests.
- Remaining coverage gaps.
- Suggested commit message.
