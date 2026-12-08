# GitHub ruleset setup

Protect `main` so daily work lands through pull requests while dated branches
remain pushable.

1. Open the repository on GitHub and go to **Settings → Rules → Rulesets**.
2. Select **New ruleset → New branch ruleset**.
3. Name it `Protect main`; set enforcement to **Active**.
4. Under **Target branches**, add the default branch (`main`).
5. Enable these rules:
   - **Require a pull request before merging**.
   - **Block force pushes**.
   - **Restrict deletions**.
6. Leave **Require approvals** off for a solo workflow. If others review your
   work, require one approval instead.
7. Leave required status checks off until a GitHub Actions check is configured.
   This repository currently documents `pnpm typecheck`, but it is a local
   script and is not itself a GitHub status check.
8. Keep bypass access limited to repository administrators (or none, if you
   want admins held to the same PR rule), then create the ruleset.

The ruleset targets only `main`; it does not prevent pushing branches such as
`8th-december-2026`. After setup, confirm that the ruleset is active and that a
change to `main` requires a pull request. The GitHub interface and available
rules depend on repository permissions and plan.

GitHub's current setup guide: [Creating rulesets for a repository](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/creating-rulesets-for-a-repository). See also [available rules](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets).
