// Keeps icon search working in every language the library ships messages for
// (CONTRIBUTING.md, "Code conventions"): each icon's `tags` array is split into
// `// <locale>` groups, one per file in src/lib/i18n/messages, in the order below,
// and none of them may be empty.
//
// Usage: node scripts/check-icon-tags.mjs
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../../..');
const messagesDir = resolve(here, '../src/lib/i18n/messages');
const iconsDir = resolve(here, '../src/lib/icons');

// English leads, the rest follow in alphabetical order of their locale id
const locales = readdirSync(messagesDir)
  .filter(name => name.endsWith('.ts') && name !== 'index.ts')
  .map(name => name.slice(0, -'.ts'.length))
  .sort((a, b) => (a === 'en' ? -1 : b === 'en' ? 1 : a.localeCompare(b)));

// Locales with their own script must have a character from it in every tag, so
// a tag filed under the wrong locale stands out
const SCRIPTS = {
  ar: /\p{Script=Arabic}/u,
  el: /\p{Script=Greek}/u,
  he: /\p{Script=Hebrew}/u,
  hi: /\p{Script=Devanagari}/u,
  ru: /\p{Script=Cyrillic}/u,
  uk: /\p{Script=Cyrillic}/u,
  'zh-CN': /\p{Script=Han}/u,
};

const TAGS = /static readonly tags: ReadonlyArray<string> = \[([\s\S]*?)\];/;
const GROUP = /^\/\/ (\S+)$/;
const STRING = /^(?:'([^']*)'|"([^"]*)"),$/;

function checkIcon(path) {
  const problems = [];
  const match = TAGS.exec(readFileSync(path, 'utf8'));
  if (!match) {
    return [{ path, message: 'no `static readonly tags` array' }];
  }

  const groups = [];
  for (const line of match[1].split('\n').map(text => text.trim())) {
    if (line === '') {
      continue;
    }
    const group = GROUP.exec(line);
    if (group) {
      groups.push({ locale: group[1], tags: [] });
      continue;
    }
    const tag = STRING.exec(line);
    if (!tag) {
      problems.push({ path, message: `unexpected line in tags: ${line}` });
    } else if (groups.length === 0) {
      problems.push({ path, message: `tag before the first locale group: ${line}` });
    } else {
      groups[groups.length - 1].tags.push(tag[1] ?? tag[2]);
    }
  }

  const found = groups.map(group => group.locale);
  const missing = locales.filter(locale => !found.includes(locale));
  const unknown = found.filter(locale => !locales.includes(locale));
  if (missing.length > 0) {
    problems.push({ path, message: `missing locale groups: ${missing.join(', ')}` });
  }
  if (unknown.length > 0) {
    problems.push({ path, message: `unknown locale groups: ${unknown.join(', ')}` });
  }
  if (missing.length === 0 && unknown.length === 0 && found.join() !== locales.join()) {
    problems.push({
      path,
      message: `locale groups out of order, expected ${locales.join(', ')}`,
    });
  }

  for (const { locale, tags } of groups) {
    if (tags.length === 0) {
      problems.push({ path, message: `empty locale group: ${locale}` });
    }
    const script = SCRIPTS[locale];
    for (const tag of script ? tags : []) {
      if (!script.test(tag)) {
        problems.push({ path, message: `'${tag}' in ${locale} has no ${locale} script` });
      }
    }
  }
  return problems;
}

const problems = readdirSync(iconsDir)
  .filter(name => name.endsWith('.component.ts'))
  .flatMap(name => checkIcon(join(iconsDir, name)));

if (problems.length > 0) {
  console.error(`\nIcon tags (${problems.length}):`);
  for (const problem of problems) {
    console.error(`  ${relative(repo, problem.path)}  ${problem.message}`);
  }
  console.error(`\nEvery icon needs a tag group for each of: ${locales.join(', ')}.\n`);
  process.exitCode = 1;
} else {
  console.log(`Icon tags OK (${locales.length} locales)`);
}
