const HEADER = '# Changelog\n\nNotable user-facing changes are recorded here for each release. Add a dated version section before creating its release tag, using ## [X.Y.Z] - YYYY-MM-DD.\n';

function changelogNotes(body) {
  const match = (body || '').match(/^##[ \t]+Patch notes[ \t]*\r?\n([\s\S]*?)(?=^##[ \t]+|(?![\s\S]))/im);
  const notes = match?.[1].trim();
  if (!notes) return null;
  // Preserve editorial categories and compatibility guidance supplied in the PR.
  if (/^### /m.test(notes)) return notes;

  const groups = new Map();
  for (const item of notes.split(/\n(?=[-*] )/)) {
    const text = item.replace(/^[-*] /, '');
    const category = /^(?:fix(?:\([^)]*\))?!?:|fix(?:ed|es)?\b)/i.test(text) ? 'Fixed' :
      /^(?:feat(?:\([^)]*\))?!?:|add(?:ed|s)?\b)/i.test(text) ? 'Added' : 'Changed';
    if (!groups.has(category)) groups.set(category, []);
    groups.get(category).push(`- ${text}`);
  }
  return [...groups].map(([category, items]) => `### ${category}\n\n${items.join('\n')}`).join('\n\n');
}

function updateChangelog(content, date, notes) {
  const entry = `## ${date}\n\n${notes}\n\n`;
  const sections = [...content.matchAll(/^## (.+)$/gm)];
  const existing = sections.find(section => section[1] === date);
  if (existing) {
    const next = sections[sections.indexOf(existing) + 1];
    return content.slice(0, existing.index) + entry + content.slice(next?.index ?? content.length);
  }
  const daily = sections.filter(section => /^\d{4}-\d{2}-\d{2}$/.test(section[1]));
  const older = daily.find(section => section[1] < date);
  const last = daily.at(-1);
  const index = older?.index ?? (last ? sections[sections.indexOf(last) + 1]?.index ?? content.length :
    sections[0]?.index ?? content.length);
  return content.slice(0, index).trimEnd() + '\n\n' + entry + content.slice(index);
}

module.exports = async function updatePullRequestChangelog({ github, context, core }, pr, date) {
  const notes = changelogNotes(pr.body);
  if (!notes) {
    core.warning(`PR #${pr.number} has no Patch notes section; CHANGELOG.md was not updated.`);
    return;
  }
  const repo = context.repo;
  let content = HEADER;
  let sha;
  try {
    const { data } = await github.rest.repos.getContent({
      ...repo, path: 'CHANGELOG.md', ref: pr.head.ref,
    });
    content = Buffer.from(data.content, 'base64').toString('utf8');
    sha = data.sha;
  } catch (error) {
    if (error.status !== 404) throw error;
  }
  const updated = updateChangelog(content, date, notes);
  if (updated === content) {
    core.info(`CHANGELOG.md is already up to date for ${date}.`);
    return;
  }
  await github.rest.repos.createOrUpdateFileContents({
    ...repo, path: 'CHANGELOG.md', branch: pr.head.ref,
    message: `docs: update changelog for ${date}`,
    content: Buffer.from(updated).toString('base64'),
    ...(sha ? { sha } : {}),
  });
  core.info(`Updated CHANGELOG.md on ${pr.head.ref} for PR #${pr.number}.`);
};

module.exports.HEADER = HEADER;
module.exports.changelogNotes = changelogNotes;
module.exports.updateChangelog = updateChangelog;
