# Daily React Native recommendations

GitHub Actions schedules generation at **09:00 Vietnam time (02:00 UTC)**, with backup attempts at **09:20 and 09:40**. GitHub may delay or drop scheduled runs; these times are not guaranteed. Each run asks OpenCode for three reusable React Native component ideas. OpenCode reads the [component catalog](../src/shared/component-catalog.json), prior reports on `main`, and recent reviewer feedback. Each idea includes a use case, a reason it fits the collection, implementation notes, and sources.

## Enable the workflow

1. Merge the [workflow](../.github/workflows/daily-recommendations.yml) into `main`.
2. Under **Settings → Secrets and variables → Actions**, create a repository secret named `NVIDIA_API_KEY`. Scheduled runs get the key from GitHub.
3. Under **Settings → Actions → General → Workflow permissions**, enable **Allow GitHub Actions to create and approve pull requests**. The workflow requests write access to repository contents and pull requests.

## Run and review

Scheduled attempts skip generation if a recommendation PR already exists for today's Vietnam date, including merged or closed PRs. Workflow concurrency serializes attempts so backups check after the preceding run finishes. If an attempt fails before creating a PR, a later scheduled attempt can retry. Manual runs always allow refreshing a report. All scheduling and generation run on GitHub Actions; no local machine is required.

To run it manually, open **Actions → Daily component recommendations → Run workflow** and select `main`. Leave `recommendation_date` empty to use today's date in Vietnam, or enter a date as `YYYY-MM-DD` to refresh that report.

After validation, the workflow opens or updates a PR from `agent/daily-recommendations-YYYY-MM-DD` into `main`. Review the sources and the ideas in `recommendations/YYYY-MM-DD.md`. Merging keeps the report in the repository. Building a recommended component is a separate decision.

## Guide future recommendations

Leave a comment in the recommendation PR's **Conversation** tab. Start it with `Feedback:` and explain which idea you liked or skipped and why.

> Feedback: I liked #2 because it works offline. Please suggest more form components that use existing dependencies.

The next run considers up to 20 comments from repository owners, members, and collaborators, ordered by most recent edit. It reads the 14 most recently updated recommendation PRs, including closed ones, plus the PR for the requested date. Each comment contributes up to 500 characters of preference text. The report's **Feedback considered** section explains how those preferences influenced the picks. To use a new comment immediately, manually rerun the workflow with that PR's date.

## Inspect a run

In the Actions run log, open **Generate recommendations** to see the model attempts. OpenCode tries NVIDIA Nemotron 3.5 Super VL first, then Nemotron 3 Ultra and Poolside Laguna XS as fallbacks. Each attempt has a 12-minute limit. If generation succeeds but the PR is missing, inspect **Validate recommendations and write scope** and **Create recommendation pull request** for the reason.

The [recommendation prompt](../.github/prompts/daily-recommendations.md) defines the selection criteria and report format. The [feedback collector](../.github/scripts/collect-feedback.cjs) defines which comments reach OpenCode.
