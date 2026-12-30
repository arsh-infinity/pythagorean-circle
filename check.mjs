// Checks this repo before publishing. Run: node check.mjs
// To rebuild the zip after changing the skill: node check.mjs --zip
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';

process.chdir(import.meta.dirname);
const name = 'pythagorean-circle';
const skill = `skills/${name}/SKILL.md`;
const zip = `${name}.zip`;
const problems = [];
const read = (file) => readFileSync(file, 'utf8').replace(/\r/g, '');

// Windows needs its own tar, which can make zip files.
const isWindows = process.platform === 'win32';
const tar = join(process.env.SystemRoot ?? '', 'System32', 'tar.exe');
if (process.argv.includes('--zip')) {
  rmSync(zip, { force: true });
  if (isWindows) execFileSync(tar, ['-a', '-cf', zip, '-C', 'skills', name]);
  else execFileSync('zip', ['-qr', join('..', zip), name], { cwd: 'skills' });
}

// 1. The skill has only the settings the Claude website accepts.
const top = read(skill).match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
const settings = Object.fromEntries(top.split('\n').map((l) => [l.split(':')[0], l.slice(l.indexOf(':') + 1).trim()]));
if (Object.keys(settings).join() !== 'name,description') problems.push('SKILL.md must start with only name and description');
if (settings.name !== name) problems.push('The skill name must match its folder');
if (!settings.description || settings.description.length > 1024) problems.push('The description must have 1 to 1024 characters');

// 2. The plugin files agree on the name.
const plugin = JSON.parse(read('.claude-plugin/plugin.json'));
const market = JSON.parse(read('.claude-plugin/marketplace.json'));
if (plugin.name !== name || market.plugins[0].name !== name) problems.push('The plugin names do not match');

// 3. The zip holds the same skill as the folder.
if (!existsSync(zip)) problems.push('The zip is missing. Run: node check.mjs --zip');
else {
  for (const file of readdirSync(`skills/${name}`)) {
    const args = isWindows ? ['-xOf', zip, `${name}/${file}`] : ['-p', zip, `${name}/${file}`];
    try {
      const inside = execFileSync(isWindows ? tar : 'unzip', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
      if (inside.replace(/\r/g, '') !== read(`skills/${name}/${file}`)) throw new Error('old copy');
    } catch {
      problems.push(`The zip has a missing or old ${file}. Run: node check.mjs --zip`);
    }
  }
}

// 4. Every link to a file in this repo works.
const pages = readdirSync('.', { recursive: true })
  .map((p) => p.replaceAll('\\', '/'))
  .filter((p) => p.endsWith('.md') && !p.startsWith('.git/') && !p.includes('/raw/'));
for (const page of pages) {
  for (const [, link] of read(page).matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^(https?:|#)/.test(link)) continue;
    if (!existsSync(join(dirname(page), link.split('#')[0]))) problems.push(`${page} has a broken link: ${link}`);
  }
}

console.log(problems.length ? problems.map((p) => `PROBLEM: ${p}`).join('\n') : `All good. ${pages.length} pages checked.`);
process.exitCode = problems.length ? 1 : 0;
