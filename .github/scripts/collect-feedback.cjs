const { writeFileSync } = require('node:fs');
const { join } = require('node:path');

module.exports = async function collectFeedback({ github, context }) {
  const repo = context.repo;
  const prefix = 'agent/daily-recommendations-';
  const target = prefix + process.env.RECOMMENDATION_DATE;
  const pulls = new Map();
  const params = { ...repo, base: 'main', state: 'all' };
  // Include the requested date even when manually revisiting an older PR.
  const sameDate = await github.rest.pulls.list({ ...params, head: repo.owner + ':' + target });
  const pages = github.paginate.iterator(github.rest.pulls.list, {
    ...params, sort: 'updated', direction: 'desc', per_page: 100,
  });
  for await (const page of pages) {
    for (const pr of page.data) {
      if (pr.head.repo?.id !== pr.base.repo.id || !pr.head.ref.startsWith(prefix)) continue;
      pulls.set(pr.number, pr);
      if (pulls.size === 14) break;
    }
    if (pulls.size === 14) break;
  }
  for (const pr of sameDate.data) pulls.set(pr.number, pr);

  const notes = [];
  for (const pr of pulls.values()) {
    const comments = await github.paginate(github.rest.issues.listComments, {
      ...repo, issue_number: pr.number, per_page: 100,
    });
    const date = pr.head.ref.slice(prefix.length);
    const accepted = comments.filter(comment =>
      ['OWNER', 'MEMBER', 'COLLABORATOR'].includes(comment.author_association) &&
      comment.user?.type === 'User' && /^\s*Feedback:\s*\S/i.test(comment.body));
    if (!accepted.length) continue;
    // Preserve the numbered ideas so comments like “more like #2” have context.
    const files = await github.paginate(github.rest.pulls.listFiles, {
      ...repo, pull_number: pr.number, per_page: 100,
    });
    const patch = files.find(file => file.filename === 'recommendations/' + date + '.md')?.patch ?? '';
    const ideas = [...patch.matchAll(/^[+ ]### Recommendation (\d+): (.+)$/gm)]
      .map(match => match[1] + ': ' + match[2].slice(0, 100)).slice(0, 3);
    for (const comment of accepted) {
      notes.push({ date, ideas, url: comment.html_url, updated: comment.updated_at,
        preference: comment.body.replace(/^\s*Feedback:\s*/i, '').trim().slice(0, 500) });
    }
  }
  notes.sort((a, b) => b.updated.localeCompare(a.updated));
  writeFileSync(join(process.env.RUNNER_TEMP, 'recommendation-feedback.json'),
    JSON.stringify(notes.slice(0, 20)));
};
