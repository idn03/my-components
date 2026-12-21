# Daily Git workflow

Use one branch for all repository work done during each local calendar day. The
branch date uses the `Asia/Ho_Chi_Minh` timezone.

## Start the day

Update the default branch and create that day's branch. Use the English ordinal
day, lowercase month, and four-digit year:

```sh
git switch main
git pull --ff-only origin main
git switch -c 8th-december-2026
```

Replace the example date with today's date. If today's branch already exists,
resume it instead:

```sh
git switch 8th-december-2026
git pull --ff-only origin 8th-december-2026
```

Make all commits for the day on this branch. Do not create separate task
branches during that day.

## End the day

Before finishing:

1. Review the day's changes and run the applicable checks (for code changes,
   `pnpm typecheck` is available).
2. Commit any remaining work with a descriptive message.
3. Push the dated branch:

   ```sh
   git push -u origin 8th-december-2026
   ```

4. Open a pull request from the dated branch into `main`. Use a title that
   summarizes the work. Include a short description and user-facing patch notes,
   for example:

   ```markdown
   ## Summary
   - Added a floating navigator component preview.

   ## Patch notes
   - Added a reusable floating navigator with configurable placement.

   ## Checks
   - `pnpm typecheck`
   ```

If there are no changes that day, do not create an empty commit or pull
request.

At 22:00 Vietnam time, the daily patch notes workflow creates the PR if needed
and commits a dated entry to `CHANGELOG.md` on the same branch. It also handles
an existing open PR. Review its `## Patch notes` section for user-facing wording;
use `### Fixed`, `### Added`, `### Changed`, and `### Compatibility` as appropriate.
After editing the description, manually rerun the workflow with that day's date
to refresh the changelog entry. Pull the bot's commit before making further local
commits. Before tagging a release, consolidate the relevant daily entries under
`## [X.Y.Z] - YYYY-MM-DD`.

## Starting a new day with an open pull request

Start the new day's branch from the latest `origin/main`. Keep the new day's
pull request independent where possible. If its work depends on an unmerged
pull request, make the dependency explicit and use the earlier branch as the
new pull request's base (a stacked pull request); change its base to `main`
after the earlier pull request is merged.
