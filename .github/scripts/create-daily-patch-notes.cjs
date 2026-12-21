const updatePullRequestChangelog = require('./update-changelog.cjs');

function vietnamDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const value = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${value.year}-${value.month}-${value.day}`;
}

function scheduledDate(now = new Date()) {
  const date = vietnamDate(now);
  const hour = Number(new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Ho_Chi_Minh', hour: '2-digit', hourCycle: 'h23',
  }).format(now));
  // A delayed 22:00 run may start after midnight. Use the most recent 22:00 slot.
  return hour >= 22 ? date :
    new Date(Date.parse(`${date}T00:00:00Z`) - 86400000).toISOString().slice(0, 10);
}

function parseDate(value) {
  const parsed = /^\d{4}-\d{2}-\d{2}$/.test(value) ? Date.parse(`${value}T00:00:00Z`) : NaN;
  if (Number.isNaN(parsed) || new Date(parsed).toISOString().slice(0, 10) !== value) {
    throw new Error('date must be a valid YYYY-MM-DD date');
  }
  return value;
}

function branchAndTitle(date) {
  const [year, month, day] = date.split('-').map(Number);
  const suffix = day % 100 >= 11 && day % 100 <= 13 ? 'th' :
    ({ 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] || 'th');
  const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', timeZone: 'UTC' })
    .format(new Date(Date.UTC(year, month - 1, 1)));
  const label = `${day}${suffix} ${monthName} ${year}`;
  return {
    branch: `${day}${suffix}-${monthName.toLowerCase()}-${year}`,
    title: `Patch Notes ${label}`,
  };
}

function patchNotes(commits) {
  const notes = commits
    .filter(({ parents }) => parents.length === 1)
    .map(({ commit }) => commit.message.split('\n', 1)[0].trim())
    .filter(Boolean)
    .map(subject => `- ${subject.replace(/[\\`*_{}\[\]<>|]/g, '\\$&')}`);
  return `## Patch notes\n\n${notes.length ? notes.join('\n') : '- See the changed files in this PR.'}\n`;
}

module.exports = async function createDailyPatchNotes({ github, context, core }, now = new Date()) {
  const date = parseDate(process.env.REQUESTED_DATE ||
    (context.eventName === 'schedule' ? scheduledDate(now) : vietnamDate(now)));
  const { branch, title } = branchAndTitle(date);
  const repo = context.repo;

  try {
    await github.rest.git.getRef({ ...repo, ref: `heads/${branch}` });
  } catch (error) {
    if (error.status !== 404) throw error;
    core.info(`No remote branch ${branch}; skipping.`);
    return;
  }

  const { data: existing } = await github.rest.pulls.list({
    ...repo, state: 'all', base: 'main', head: `${repo.owner}:${branch}`, per_page: 100,
  });
  if (existing.some(pr => pr.merged_at)) {
    core.info(`A PR for ${branch} is already merged; skipping.`);
    return;
  }
  const open = existing.find(pr => pr.state === 'open');
  if (open) {
    await updatePullRequestChangelog({ github, context, core }, open, date);
    return;
  }

  const { data: comparison } = await github.rest.repos.compareCommitsWithBasehead({
    ...repo, basehead: `main...${branch}`,
  });
  if (comparison.ahead_by === 0 || comparison.files.length === 0) {
    core.info(`${branch} has no changes to merge into main; skipping.`);
    return;
  }

  const { data: pr } = await github.rest.pulls.create({
    ...repo, base: 'main', head: branch, title,
    body: patchNotes(comparison.commits),
  });
  core.info(`Created ${pr.html_url}`);
  await updatePullRequestChangelog({ github, context, core }, pr, date);
};

module.exports.vietnamDate = vietnamDate;
module.exports.scheduledDate = scheduledDate;
module.exports.parseDate = parseDate;
module.exports.branchAndTitle = branchAndTitle;
module.exports.patchNotes = patchNotes;
