// Keeps the library on native class bindings and host metadata (CONTRIBUTING.md,
// "Code conventions"): any NgClass, ngClass binding, @HostListener or
// @HostBinding in a template or source file fails the check.
//
// Usage: node scripts/check-angular-apis.mjs [dir ...]
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../../..');

const RULES = [
  {
    pattern: /\b[Nn]gClass\b/,
    message: 'NgClass: bind with [class] or [class.name] instead',
  },
  {
    pattern: /@HostListener\b/,
    message: '@HostListener: listen through the host metadata instead',
  },
  {
    pattern: /@HostBinding\b/,
    message: '@HostBinding: bind through the host metadata instead',
  },
];

function sourceFiles(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      found.push(...sourceFiles(path));
    } else if (name.endsWith('.ts') || name.endsWith('.html')) {
      found.push(path);
    }
  }
  return found;
}

function checkFile(path) {
  const problems = [];
  readFileSync(path, 'utf8')
    .split('\n')
    .forEach((line, index) => {
      for (const { pattern, message } of RULES) {
        if (pattern.test(line)) {
          problems.push({ path, line: index + 1, message });
        }
      }
    });
  return problems;
}

const targets = process.argv.slice(2);
const roots = (targets.length > 0 ? targets : ['packages/ui/src/lib']).map(dir =>
  resolve(repo, dir),
);

const problems = roots.flatMap(root => sourceFiles(root).flatMap(checkFile));

if (problems.length > 0) {
  console.error(`\nAngular APIs (${problems.length}):`);
  for (const problem of problems) {
    console.error(
      `  ${relative(repo, problem.path)}:${problem.line}  ${problem.message}`,
    );
  }
  console.error('\nSee the code conventions in CONTRIBUTING.md.\n');
  process.exitCode = 1;
} else {
  console.log('Angular APIs OK');
}
