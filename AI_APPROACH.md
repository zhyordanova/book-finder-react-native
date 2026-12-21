# Using AI for this task

This is how I would approach the task with an AI coding assistant such as GitHub Copilot, Claude Code, or Cursor. I would use it to move faster on repetitive work, but the architecture, decisions, and review would stay with me. Nothing generated would be committed before I read it and checked that it works.

## Instructions file

The first thing I would add is an instructions file in the repository (`.github/copilot-instructions.md`, `AGENTS.md`, or `CLAUDE.md`, depending on the tool). The assistant reads it in every session, so the same requirements do not need to be repeated. For this project it would contain:

- The task requirements: two screens, Open Library Search and Books APIs, Android and iOS, and feedback for errors and slow connections.
- The constraints: bare React Native with TypeScript, no Expo, no Open Library client libraries, and no styling libraries.
- The commands for running the app, tests, type check, and lint.
- The conventions: feature-based folders, DTOs mapped to app models before they reach the UI, and tests in `__tests__` folders next to the code they cover, written with `it` and React Native Testing Library.
- The rule that a change is finished only when `npm test`, `npm run typecheck`, and `npm run lint` pass.

I would keep this file up to date. If I had to correct the assistant on something that was not a one-off, I would add it as a rule.

## Workflow

I would start by asking for a plan without code changes and adjust it where I disagree. The plan would follow the commits I want: project setup, theme, models and DTOs, HTTP layer with timeout, Open Library API, mappers, hooks, shared components, the search screen, the details screen, and finally pagination and slow-network feedback.

For every step I would:

1. Ask for one small, focused change and describe the expected result.
2. Provide the Open Library documentation or a real API response instead of relying on what the assistant remembers. For example, a real work response shows that it contains only author keys, not names, which affects how the details screen gets authors.
3. Run the tests, type check, lint, and Prettier.
4. Review the diff and ask for fixes or simplifications when the result is more complex than needed.
5. Check UI changes on both iOS and Android, including slow and failing requests.
6. Commit.

## Other ways to use it

- **Code review before commits.** A separate review pass often finds things missed while writing. I would treat its findings as leads to verify, not as conclusions.
- **Edge cases and tests.** Asking which cases I missed, such as missing authors, empty search results, failed edition requests, or timeouts, and adding focused tests for them.
- **Debugging native builds.** Giving it the full error from Metro, Xcode, or Gradle, which can save a lot of time.
- **Automatic checks.** Hooks that run Prettier and lint after edits and the tests before the assistant reports that it is done.
- **Documentation.** Keeping the README in sync with the code.

## Summary

The biggest time savings would be in project setup, DTOs and mappers, repetitive components, and tests. Decisions about structure, scope, and trade-offs would remain mine, as would testing on real devices and on a slow network. The time saved would go into reviewing and testing, not replace them.
