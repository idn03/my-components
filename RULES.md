# Development Rules

These human-maintained rules apply to all implementation work in this
repository.

## Engineering

1. Use TypeScript by default.
2. Choose clear, meaningful names and explicit types where they improve safety.
3. Keep files below 120 lines; split cohesive responsibilities when they grow.
4. Prefer small, composable functions and simple, maintainable designs.
5. Favor immutable data and return new instances when practical.
6. Separate pure logic, data structures, and side effects.
7. Maximize testability through pure logic and dependency injection.
8. Prefer built-in or proven dependencies over custom infrastructure.
9. Use named exports. React component and screen filenames must use PascalCase
   matching the exported component, such as `TabView.tsx` and `TabsViewScreen.tsx`.
   Use kebab-case for directories and other files, except filenames required by
   the framework (such as Expo Router route files). Avoid unnecessary barrel files.
10. Apply YAGNI: keep the core small and avoid speculative abstractions.
11. Log errors in catch paths; never silently swallow failures.
12. Investigate unclear failures with temporary diagnostic logging, then remove
    noise that is not part of the intended behavior.
13. Do not uncritically accept requirements or agent claims; verify evidence.
14. Always use NativeWind classes for styling. Reserve inline styles for dynamic
    values that cannot be expressed with classes, such as calculated safe-area offsets.

## Repository hygiene

29. Do all work for a local calendar day on one daily branch named
    `<ordinal>-<month>-<year>` (for example, `8th-december-2026`). Start each
    new day from the latest `origin/main`; never make task changes directly on
    `main`.
30. Before ending the day, run the applicable local checks, commit the day's
    work, push the daily branch, and open a pull request to `main` with a
    concise change summary and user-facing patch notes. See
    [Daily Git workflow](docs/git-workflow.md).
31. Keep temporary investigation or run documents in `docs/temps/`, using a UTC
    timestamp prefix, and report their paths.
32. Do not modify generated files or dependency lockfiles without a reason tied
    to the requested change.
33. Keep documentation minimal and limited to behavior needed to use or
    maintain the harness.
