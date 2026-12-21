const test = require('node:test');
const assert = require('node:assert/strict');
const createDailyPatchNotes = require('./create-daily-patch-notes.cjs');
const { HEADER, changelogNotes, updateChangelog } = require('./update-changelog.cjs');

const date = '2026-12-21';
const branch = '21st-december-2026';
const body = '## Summary\n\nSome work.\n\n## Patch notes\n\n### Fixed\n\n- Keep nested folders intact.\n\n### Compatibility\n\n- Existing workspaces need no migration.\n\n## Checks\n\n- Typecheck passed.\n';

test('extracts patch notes and preserves categories without copying other PR sections', () => {
  assert.equal(changelogNotes(body), '### Fixed\n\n- Keep nested folders intact.\n\n### Compatibility\n\n- Existing workspaces need no migration.');
  assert.equal(changelogNotes('## Summary\nNo patch notes.'), null);
  assert.equal(changelogNotes('## Patch notes\n\n## Checks\nPassed.'), null);
});

test('groups generated commit subjects without inventing compatibility claims', () => {
  const notes = changelogNotes('## Patch notes\n\n- fix(storage): keep folders\n- feat: add preview\n- Update navigation\n  with keyboard support\n');
  assert.equal(notes, '### Fixed\n\n- fix(storage): keep folders\n\n### Added\n\n- feat: add preview\n\n### Changed\n\n- Update navigation\n  with keyboard support');
});

test('keeps daily entries newest first, replaces one date, and preserves releases', () => {
  const release = '## [1.0.0] - 2026-12-17\n\n### Added\n\n- First release.\n';
  const initial = HEADER + '\n' + release;
  const first = updateChangelog(initial, date, '### Fixed\n\n- A fix.');
  const older = updateChangelog(first, '2026-12-20', '### Added\n\n- A feature.');
  const newer = updateChangelog(older, '2026-12-22', '### Changed\n\n- A change.');
  assert.ok(newer.indexOf('## 2026-12-22') < newer.indexOf('## 2026-12-21'));
  assert.ok(newer.indexOf('## 2026-12-21') < newer.indexOf('## 2026-12-20'));
  assert.ok(newer.endsWith(release));
  const updated = updateChangelog(newer, date, '### Fixed\n\n- Revised fix.');
  assert.equal(updated.match(/^## 2026-12-21$/gm).length, 1);
  assert.ok(!updated.includes('- A fix.'));
  assert.ok(updated.includes('- A feature.'));
  assert.equal(updateChangelog(updated, date, '### Fixed\n\n- Revised fix.'), updated);
});

function fixture({ existing = [], content = HEADER, noBranch = false, noChanges = false, failWrite = false } = {}) {
  const calls = [];
  const pr = { number: 42, state: 'open', body, head: { ref: branch }, html_url: 'https://example.test/pull/42' };
  const github = { rest: {
    git: { getRef: async () => {
      if (noBranch) throw Object.assign(new Error('Not found'), { status: 404 });
      return { data: {} };
    } },
    pulls: {
      list: async () => ({ data: existing.map(item => ({ ...pr, ...item })) }),
      create: async args => {
        calls.push(['create', args]);
        return { data: { ...pr, body: args.body } };
      },
    },
    repos: {
      compareCommitsWithBasehead: async () => ({ data: {
        ahead_by: noChanges ? 0 : 1, files: noChanges ? [] : [{ filename: 'app.tsx' }],
        commits: [{ parents: [{}], commit: { message: 'fix: keep nested folders\n\nDetails' } }],
      } }),
      getContent: async args => {
        calls.push(['read', args]);
        if (content === null) throw Object.assign(new Error('Not found'), { status: 404 });
        return { data: { sha: 'old-sha', content: Buffer.from(content).toString('base64') } };
      },
      createOrUpdateFileContents: async args => {
        if (failWrite) throw Object.assign(new Error('Conflict'), { status: 409 });
        calls.push(['write', args]);
      },
    },
  } };
  return {
    calls,
    run: () => createDailyPatchNotes({
      github, context: { repo: { owner: 'owner', repo: 'repo' }, eventName: 'workflow_dispatch' },
      core: { info() {}, warning() {} },
    }, new Date('2026-12-21T15:00:00Z')),
  };
}

test('creates the PR before committing the changelog to its branch', async () => {
  const { calls, run } = fixture();
  await run();
  assert.deepEqual(calls.map(([name]) => name), ['create', 'read', 'write']);
  const write = calls[2][1];
  assert.equal(write.branch, branch);
  assert.equal(write.path, 'CHANGELOG.md');
  assert.equal(write.sha, 'old-sha');
  assert.equal(write.message, `docs: update changelog for ${date}`);
  assert.match(Buffer.from(write.content, 'base64').toString(), /## 2026-12-21\n\n### Fixed\n\n- fix: keep nested folders/);
});

test('retries an existing open PR and creates a missing changelog', async () => {
  const { calls, run } = fixture({ existing: [{}], content: null });
  await run();
  assert.deepEqual(calls.map(([name]) => name), ['read', 'write']);
  assert.ok(!('sha' in calls[1][1]));
  const content = Buffer.from(calls[1][1].content, 'base64').toString();
  assert.ok(content.startsWith(HEADER));
  assert.ok(content.includes('### Compatibility'));
});

test('rerunning unchanged notes creates no extra commit', async () => {
  const content = updateChangelog(HEADER, date, changelogNotes(body));
  const { calls, run } = fixture({ existing: [{}], content });
  await run();
  assert.deepEqual(calls.map(([name]) => name), ['read']);
});

test('skips merged PRs, absent branches, branches without changes, and missing patch notes', async () => {
  for (const options of [
    { existing: [{ merged_at: '2026-12-21T16:00:00Z', state: 'closed' }] },
    { noBranch: true }, { noChanges: true }, { existing: [{ body: '## Summary\nOnly a summary.' }] },
  ]) {
    const { calls, run } = fixture(options);
    await run();
    assert.deepEqual(calls, []);
  }
});

test('surfaces a failed changelog commit so the workflow can be retried', async () => {
  const { run } = fixture({ failWrite: true });
  await assert.rejects(run(), { status: 409 });
});
