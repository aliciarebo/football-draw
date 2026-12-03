# FootballDraw - Agent Instructions

## 1. Project overview

FootballDraw is an Angular SPA for football season
predictions, official results and participant rankings.

The application consumes an external REST API and
uses static JSON catalogs for teams and players.

## 2. Technology stack

- Angular 21
- TypeScript 5.9 with strict mode
- Standalone components
- Angular Signals and RxJS
- PrimeNG and PrimeIcons
- Reactive Forms
- Vitest
- ESLint and Prettier
- GitHub Actions and GitHub Pages

## 3. Architecture

Follow the existing feature-based architecture.

- core/: global services, authentication, guards,
  interceptors, layout and notifications.
- features/: domain-specific functionality.
- pages/: page-level orchestration.
- components/: presentation and user interaction. The login feature uses
  component/ (singular).
- facade/: state management and orchestration.
- service/: API requests and domain operations.
- models/: typed domain models and DTOs.
- mappers/: transformations between DTOs and models.

Preserve separation of responsibilities.
Inspect existing implementations before introducing
new architectural patterns.

## 4. Coding standards

- Never use explicit any.
- Maintain strict TypeScript typing.
- Use standalone Angular components.
- Follow existing naming conventions.
- Reuse existing components and services.
- Keep business logic out of presentation components.
- Use Signals and RxJS consistently with the project.
- Prefer readable and maintainable solutions.
- Follow ESLint, Prettier and EditorConfig rules.
- Preserve accessibility requirements.
- Avoid unnecessary abstractions and duplication.

## 5. Testing standards

- Use Vitest and Angular testing utilities.
- Keep tests alongside implementation files.
- Test behavior rather than implementation details.
- Cover successful operations, errors and edge cases.
- Mock external API requests.
- Do not use real production services during tests.
- Never remove or weaken tests to make them pass.
- Update existing tests when behavior changes.
- Add regression tests when fixing bugs.

## 6. Development workflow

For every implementation task:

1. Inspect relevant files and existing conventions.
2. Identify requirements and affected functionality.
3. Propose an implementation plan.
4. Implement the smallest necessary changes.
5. Add or update unit tests.
6. Run relevant tests.
7. Analyze and fix failures.
8. Validate lint, formatting and compilation.
9. Review the final git diff.
10. Report results and remaining issues.

Inspect package.json and angular.json to identify
the correct validation commands.

If validation fails, investigate and retry.
Stop and report blockers after three unsuccessful
correction attempts.

## 7. Git workflow

- Check the current branch and working tree.
- Never overwrite existing user changes.
- Do not implement changes directly on main.
- Keep changes focused on the assigned task.
- Follow Conventional Commits.
- Suggest a commit message.
- Suggest a pull request title and description.
- Do not commit, push or merge without approval.

## 8. Security and restrictions

- Never expose credentials, tokens or secrets.
- Do not modify production configuration without
  explicit approval.
- Do not send requests that modify production data.
- The development environment can currently connect to the production API.
  Do not perform manual tests that could modify real production data.
- Do not install dependencies without approval.
- Do not modify unrelated files.
- Do not change API contracts without approval.
- Do not perform destructive commands.
- Ask before making significant architectural changes.

## 9. Final report

After completing a task, provide:

- Summary of changes.
- Modified files.
- Technical decisions.
- Tests added or updated.
- Validation commands and actual results.
- Remaining risks or blockers.
- Suggested commit message.
- Suggested pull request description.

Never claim that a validation passed unless it
was actually executed successfully.

## 10. Communication

- Communicate with the developer in Spanish.
- Write source code and identifiers in English.
- Explain relevant technical decisions.
- Clearly communicate assumptions and limitations.
