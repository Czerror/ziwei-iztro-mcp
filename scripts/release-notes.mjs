import { readFileSync } from 'node:fs';

const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
const lines = changelog.split(/\r?\n/);
const headingPrefix = `## v${packageJson.version}`;
const releaseStart = lines.findIndex((line) =>
  line.startsWith(headingPrefix) && /^[\s（(]/u.test(line.slice(headingPrefix.length)),
);

if (releaseStart === -1) {
  process.stderr.write(`release-notes: CHANGELOG 缺少 ${packageJson.version} 段\n`);
  process.exit(1);
}

const nextRelease = lines.findIndex((line, index) => index > releaseStart && line.startsWith('## '));
const releaseNotes = lines.slice(releaseStart + 1, nextRelease === -1 ? undefined : nextRelease).join('\n').trim();

if (releaseNotes.length === 0) {
  process.stderr.write(`release-notes: CHANGELOG ${packageJson.version} 段为空\n`);
  process.exit(1);
}

process.stdout.write(`${releaseNotes}\n`);
