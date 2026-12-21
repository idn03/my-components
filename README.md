# My Components

A personal collection of custom React Native components for reuse across projects. This Expo app gives each component a place to develop and preview on iOS and Android before bringing it into another app. It uses TypeScript, NativeWind for styling, and Expo Router for preview screens.

## Run locally

```sh
pnpm install --frozen-lockfile
pnpm start
```

Press `i` to open the iOS simulator or `a` to open the Android emulator. Run `pnpm typecheck` to check the TypeScript code.

## Add a component

Each catalog item has a reusable component, a live preview screen, and an Expo Router route. Follow these steps to add one:

1. **Add it to the catalog.** Add an object to [`src/shared/component-catalog.json`](src/shared/component-catalog.json) with a unique kebab-case `id`, display `name`, route `href`, short `description`, and searchable `keywords`:

   ```json
   {
     "id": "notice-card",
     "name": "Notice Card",
     "href": "/notice-card",
     "description": "A compact card for a notice or status update.",
     "keywords": ["notice", "card", "status"]
   }
   ```

   The component list reads this file and sorts items alphabetically, so you do not need to edit the list screen.

2. **Build the component and preview.** Create `src/screens/<id>/components/<ComponentName>.tsx` for the reusable component and `src/screens/<id>/components/<ComponentName>Preview.tsx` for an interactive example. Keep component-specific files in this folder.

3. **Create the guide screen.** Add `src/screens/<id>/<ScreenName>Screen.tsx`. Use the shared `ComponentScreenLayout` from `@/src/shared/components` to show the preview, code usage examples, props, dependencies, and any important notes. See an existing screen such as [`AutoScrollTextScreen.tsx`](src/screens/autoscroll-text/AutoScrollTextScreen.tsx) for the pattern.

4. **Connect the route.** Create `app/<route>.tsx` where `<route>` matches the path in the catalog `href`. Export the screen as the default route component:

   ```tsx
   export { NoticeCardScreen as default } from '@/src/screens/notice-card/NoticeCardScreen';
   ```

5. **Check the result.** Run `pnpm typecheck`, then open the new entry from the component list and confirm the preview and usage examples work. If the component needs a package that is not installed, add it with pnpm and include it in the screen's dependency list.

## Contribute

Have a React Native component you think others would find useful? You’re invited to contribute it! Add a preview so people can see it in action, then open a pull request. New ideas, improvements, and feedback are all welcome—thanks for helping this collection grow.

Repository changes use one dated branch per workday. See the [daily Git workflow](docs/git-workflow.md) and [GitHub ruleset setup](docs/github-ruleset-setup.md).

### Daily patch notes PR

At 22:00 Vietnam time, the [daily patch notes workflow](.github/workflows/daily-patch-notes.yml) looks for a pushed branch named like `17th-december-2026`. If that branch has changes against `main` and no open or merged PR, it creates a PR titled `Patch Notes 17th December 2026`. The `## Patch notes` section lists the branch's commit subjects. After creating the PR, the GitHub bot adds a separate commit to that PR's branch updating [CHANGELOG.md](CHANGELOG.md) with a dated entry from its patch notes.

The workflow can also be run manually with an optional `YYYY-MM-DD` Vietnam date. For an existing open PR, it updates that day's changelog entry from the current PR description without creating a duplicate PR or entry. An unchanged entry creates no commit; merged PRs are skipped. Edit the PR's patch notes to describe user-facing changes clearly, using `### Fixed`, `### Added`, `### Changed`, or `### Compatibility` as needed, then rerun the workflow to refresh the changelog. Compatibility notes are included only when supplied in the PR. Before creating a release tag, add a version section using `## [X.Y.Z] - YYYY-MM-DD` and consolidate the relevant daily entries.

Scheduled workflows run from `main`, so this automation starts after the workflow is merged there. GitHub may delay scheduled runs.

## Daily recommendations

GitHub Actions can research three React Native component ideas each day and
open a pull request containing a dated Markdown file under `recommendations/`.
Review the sources and merge only recommendations you want to keep. To enable
the workflow, add `NVIDIA_API_KEY` as a repository Actions secret. You can also
run it manually from the Actions tab.

To guide future picks, leave a PR conversation comment such as
`Feedback: I liked #2 because it works offline. More form components, please.`
The workflow considers the newest 20 matching comments from owners, members,
and collaborators across the 14 most recently updated recommendation PRs,
including closed PRs. Each report explains which feedback influenced its picks.
To refresh an open PR, run the workflow manually with its recommendation date.

## Reuse a component

Copy the component and any local files it imports into the destination project. Install the packages it uses. For components styled with NativeWind, make sure the destination app has NativeWind configured and scans the component’s new location. Then import the component into the screen where you need it.
