// Cross-references the three hand-or-tool-maintained docs sources to catch
// drift between a component's real API and what the website + Storybook expose:
//   1. ui-api.generated.ts  - inputs/outputs/methods (compodoc, source of truth)
//   2. *.component.knobs.ts  - interactive playground controls (website + stories)
//   3. messages/en.ts        - API-reference descriptions and control labels
//                              (mirrored to all locales)
//
// Run via `pnpm --filter @eagami/ui check-parity`. Exits non-zero when any
// input or output lacks a description, a knob points at no real input, or a
// demo control has no label.
import { readFileSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const here = dirname(fileURLToPath(import.meta.url));
const repo = resolve(here, '../../..');
const API_FILE = resolve(repo, 'apps/website/src/app/data/ui-api.generated.ts');
const EN_FILE = resolve(repo, 'apps/website/src/app/i18n/messages/en.ts');
const KNOBS_BARREL = resolve(here, '../src/playground-knobs.ts');
const LIB_DIR = resolve(here, '../src/lib');
const API_REFERENCE_FILE = resolve(
  repo,
  'apps/website/src/app/pages/ui/components/_playground/api-reference.component.ts',
);

// Primary demo slug -> public sub-components documented alongside it. A knob on
// the primary may drive a sub-component input (e.g. the radio demo's `size` is a
// <ea-radio-group> input), so the stale-knob check unions both APIs. Parsed from
// the website's own map rather than duplicated, so the two cannot drift.
const RELATED_SLUGS = parseRelatedSlugs();

function parseRelatedSlugs() {
  const source = readText(API_REFERENCE_FILE);
  const start = source.indexOf('const RELATED_SLUGS');
  const open = source.indexOf('{', start);
  const close = source.indexOf('};', open);
  if (start === -1 || open === -1 || close === -1) {
    throw new Error(`Could not parse RELATED_SLUGS from ${API_REFERENCE_FILE}`);
  }
  const body = source.slice(open + 1, close);
  const map = {};
  for (const [, key, list] of body.matchAll(/'?([\w-]+)'?\s*:\s*\[([^\]]*)\]/g)) {
    map[key] = Array.from(list.matchAll(/'([^']+)'/g), m => m[1]);
  }
  return map;
}

// Inputs/outputs that are intentionally never wired as interactive knobs:
// content-projection slots, template refs, complex object/array config, and
// event outputs. Listing them keeps the "missing knob" advisory signal honest.
const KNOB_EXEMPT = new Set([
  'errorMessages',
  'showErrorsOn',
  'ariaLabel',
  'ariaLabelledby',
  'cellTemplate',
  'columns',
  'rows',
  'data',
  'sizingRows',
  'rowHref',
  'items',
  'options',
  'value',
  'ngModel',
  'pushTarget',
]);

// Inputs described once for every component by a fallback in the website's
// api-reference.component.ts, rather than per slug.
const SHARED_DESCRIPTIONS = new Set([
  'errorMessages',
  'showErrorsOn',
  'ariaLabel',
  'labelHelp',
]);

// Controls labelled once for every demo by a fallback in the website's
// component-playground.component.ts, rather than per slug.
const SHARED_LABELS = new Set(['triggerError']);

function readText(path) {
  return readFileSync(path, 'utf8');
}

// Extracts the object literal that follows `marker` in `src`, brace-matching
// while ignoring braces inside string literals so prose values are safe.
function extractObjectLiteral(src, marker) {
  const at = src.indexOf(marker);
  if (at === -1) {
    throw new Error(`marker not found: ${marker}`);
  }
  const open = src.indexOf('{', at);
  let depth = 0;
  let quote = null;
  for (let i = open; i < src.length; i++) {
    const ch = src[i];
    const prev = src[i - 1];
    if (quote) {
      if (ch === quote && prev !== '\\') {
        quote = null;
      }
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      quote = ch;
      continue;
    }
    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0) {
        return src.slice(open, i + 1);
      }
    }
  }
  throw new Error(`unbalanced braces after ${marker}`);
}

function evalObject(literal) {
  return new Function(`return (${literal});`)();
}

// --- 1. UI_API ---------------------------------------------------------------
const apiSrc = readText(API_FILE);
const UI_API = evalObject(extractObjectLiteral(apiSrc, 'export const UI_API'));

// --- 2. knobs (slug -> arg names) -------------------------------------------
const barrel = readText(KNOBS_BARREL);
const importPaths = new Map(); // exportName -> file path
for (const m of barrel.matchAll(
  /import\s*\{\s*(\w+)\s*\}\s*from\s*'(\.\/lib\/[^']+)'/g,
)) {
  importPaths.set(m[1], resolve(here, '..', 'src', `${m[2].replace(/^\.\//, '')}.ts`));
}
const slugToExport = new Map(); // slug -> exportName
const registry = extractObjectLiteral(barrel, 'export const PLAYGROUND_KNOBS');
for (const m of registry.matchAll(/(?:'([^']+)'|(\w[\w-]*))\s*:\s*(\w+_KNOBS)\s*,/g)) {
  slugToExport.set(m[1] ?? m[2], m[3]);
}

const knobNames = new Map(); // slug -> { all:Set, demoOnly:Set }
for (const [slug, exp] of slugToExport) {
  const file = importPaths.get(exp);
  if (!file) {
    continue;
  }
  let src = readText(file);
  src = src.replace(/^\s*import[^\n]*\n/gm, '');
  src = src.replace(/export const \w+\s*(?::\s*ComponentKnobs)?\s*=/, 'return');
  src = src.replace(/\bas const\b/g, '');

  const knobs = new Function(src)();
  const all = new Set(Object.keys(knobs.argTypes ?? {}));
  const demoOnly = new Set(
    Object.entries(knobs.argTypes ?? {})
      .filter(([, v]) => v && v.demoOnly)
      .map(([k]) => k),
  );
  knobNames.set(slug, { all, demoOnly });
}

// --- 3. descriptions (slug -> Set of described keys) ------------------------
const enSrc = readText(EN_FILE);
const descriptions = evalObject(extractObjectLiteral(enSrc, 'descriptions:'));
const describedKeys = new Map();
for (const [slug, dict] of Object.entries(descriptions)) {
  describedKeys.set(slug, new Set(Object.keys(dict)));
}

// --- cross-reference --------------------------------------------------------
const apiSlugs = Object.keys(UI_API).sort();
const missingDesc = []; // { slug, kind, name }
const missingKnob = []; // { slug, name }
const staleKnob = []; // { slug, name }
const staleDesc = []; // { slug, name }

for (const slug of apiSlugs) {
  const api = UI_API[slug];
  const desc = describedKeys.get(slug) ?? new Set();
  const knob = knobNames.get(slug) ?? { all: new Set(), demoOnly: new Set() };
  const apiInputNames = new Set(api.inputs.map(p => p.name));
  const apiOutputNames = new Set(api.outputs.map(p => p.name));
  // Service methods are described under `ServiceName.method`, apart from the
  // component's own members
  const apiMethodNames = new Set([
    ...api.methods.map(m => m.name),
    ...(api.service?.methods ?? []).map(m => `${api.service.name}.${m.name}`),
  ]);

  for (const p of api.inputs) {
    if (!desc.has(p.name) && !SHARED_DESCRIPTIONS.has(p.name)) {
      missingDesc.push({ slug, kind: 'input', name: p.name });
    }
    if (!knob.all.has(p.name) && !KNOB_EXEMPT.has(p.name) && p.type !== 'TemplateRef') {
      missingKnob.push({ slug, name: p.name, type: p.type });
    }
  }
  for (const p of api.outputs) {
    if (!desc.has(p.name)) {
      missingDesc.push({ slug, kind: 'output', name: p.name });
    }
  }
  // Knobs that map to no real input or output, unioning related sub-components
  // (a knob may drive an event output as a Storybook action, or a sub-component
  // input). Anything left is a typo or a removed input.
  const boundNames = new Set([...apiInputNames, ...apiOutputNames]);
  for (const related of RELATED_SLUGS[slug] ?? []) {
    for (const p of UI_API[related]?.inputs ?? []) {
      boundNames.add(p.name);
    }
    for (const p of UI_API[related]?.outputs ?? []) {
      boundNames.add(p.name);
    }
  }
  for (const name of knob.all) {
    if (knob.demoOnly.has(name)) {
      continue;
    }
    if (!boundNames.has(name)) {
      staleKnob.push({ slug, name });
    }
  }
  // Descriptions for keys that aren't an input, output, or method
  for (const name of desc) {
    if (
      !apiInputNames.has(name) &&
      !apiOutputNames.has(name) &&
      !apiMethodNames.has(name)
    ) {
      staleDesc.push({ slug, name });
    }
  }
}

// Demo template knob coverage: every instance of the component on its own demo
// page must bind every knob that maps to one of its inputs. A knob bound on no
// instance passes when the page TS consumes it, the programmatic route to the
// component. Every knob slug has both page files, so a failed read is a rename
// to surface, not a case to skip.
const DEMO_PAGES_DIR = resolve(repo, 'apps/website/src/app/pages/ui/components');
const unboundKnobs = []; // { slug, name, index, total }
// Attribute values may hold `>` inside binding expressions, so a tag runs to
// the first `>` outside quotes
const TAG_ATTRS = `(?:"[^"]*"|'[^']*'|[^>"'])*`;
for (const [slug, knob] of knobNames) {
  const api = UI_API[slug];
  if (!api) {
    continue;
  }
  const inputNames = new Set(api.inputs.map(p => p.name));
  const required = [...knob.all].filter(n => !knob.demoOnly.has(n) && inputNames.has(n));
  if (!required.length) {
    continue;
  }
  const html = readText(
    resolve(DEMO_PAGES_DIR, slug, `${slug}-demo-page.component.html`),
  );
  const pageTs = readText(
    resolve(DEMO_PAGES_DIR, slug, `${slug}-demo-page.component.ts`),
  );
  // A knob may be bound by its property name or by the kebab-case attribute
  // an alias exposes
  const bindingRe = name => {
    const kebab = name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
    return new RegExp(`\\s[\\[(]{0,2}(?:${name}|${kebab})[\\])]{0,2}=`);
  };
  const instances = [];
  if (api.selector.startsWith('[')) {
    const attrRe = bindingRe(api.selector.slice(1, -1));
    for (const [tag] of html.matchAll(new RegExp(`<[a-z]${TAG_ATTRS}>`, 'gi'))) {
      if (attrRe.test(tag)) {
        instances.push(tag);
      }
    }
  } else {
    // `(?![\w-])` so `ea-menu` cannot also swallow every `ea-menu-item`
    for (const [tag] of html.matchAll(
      new RegExp(`<${api.selector}(?![\\w-])${TAG_ATTRS}>`, 'g'),
    )) {
      instances.push(tag);
    }
  }
  for (const name of required) {
    const re = bindingRe(name);
    const boundSomewhere = instances.some(tag => re.test(tag));
    if (!boundSomewhere && new RegExp(`state\\(\\)\\.${name}\\b`).test(pageTs)) {
      continue;
    }
    instances.forEach((tag, index) => {
      if (!re.test(tag)) {
        unboundKnobs.push({ slug, name, index: index + 1, total: instances.length });
      }
    });
  }
}

// Demo control labels: every control a demo page lists needs an entry in
// `knobLabels`, or each locale falls back to the English name of the input. The
// page's own `knobs` list is evaluated, so controls it adds through the
// playground helpers count as well as those from the component's knobs file.
const moduleExports = new Map();

// Stands in for Angular, the library and everything else a knob list never reads
const inert = new Proxy(function () {}, {
  get: (_, key) => (key === Symbol.toPrimitive ? () => '' : inert),
  apply: () => inert,
  construct: () => inert,
});

function evaluateModule(source, dir) {
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  const require = specifier => {
    if (specifier === '@app/data/ui-api.generated') {
      return { UI_API };
    }
    if (specifier === '@eagami/ui-knobs') {
      return loadModule(KNOBS_BARREL);
    }
    return specifier.startsWith('.')
      ? loadModule(`${resolve(dir, specifier)}.ts`)
      : inert;
  };
  const exports = {};
  new Function('exports', 'require', outputText)(exports, require);
  return exports;
}

function loadModule(path) {
  if (!moduleExports.has(path)) {
    moduleExports.set(path, evaluateModule(readText(path), dirname(path)));
  }
  return moduleExports.get(path);
}

function demoControls(slug) {
  const path = resolve(DEMO_PAGES_DIR, slug, `${slug}-demo-page.component.ts`);
  const page = ts.createSourceFile(path, readText(path), ts.ScriptTarget.Latest, true);
  const knobs = page.statements
    .filter(ts.isClassDeclaration)
    .flatMap(declaration => [...declaration.members])
    .find(
      member => ts.isPropertyDeclaration(member) && member.name.getText() === 'knobs',
    );
  if (!knobs?.initializer) {
    throw new Error(`Could not find the knobs list in ${path}`);
  }
  const setup = page.statements.filter(statement => !ts.isClassDeclaration(statement));
  const source = [
    ...setup.map(statement => statement.getText()),
    `export const knobs = ${knobs.initializer.getText()};`,
  ].join('\n');
  return evaluateModule(source, dirname(path)).knobs.map(knob => knob.name);
}

const knobLabels = evalObject(extractObjectLiteral(enSrc, 'knobLabels:'));
const missingLabel = []; // { slug, name }
for (const slug of knobNames.keys()) {
  for (const name of demoControls(slug)) {
    if (!knobLabels[slug]?.[name] && !SHARED_LABELS.has(name)) {
      missingLabel.push({ slug, name });
    }
  }
}

// Story wiring: a component with a knobs file must surface those knobs in its
// Storybook story (import *_KNOBS + spread its argTypes/args), so Storybook and
// the website playground expose the same controls. Catches the class of drift
// where an input is demoable on the site but not in Storybook.
const unwiredStories = [];
for (const dir of readdirSync(LIB_DIR, { withFileTypes: true })) {
  if (!dir.isDirectory()) {
    continue;
  }
  const d = resolve(LIB_DIR, dir.name);
  const files = readdirSync(d);
  const hasKnobs = files.some(f => f.endsWith('.knobs.ts'));
  const storyFile = files.find(f => f.endsWith('.stories.ts'));
  if (!hasKnobs || !storyFile) {
    continue;
  }
  const story = readText(resolve(d, storyFile));
  if (!/_KNOBS/.test(story) || !/argTypes\s*:/.test(story)) {
    unwiredStories.push(dir.name);
  }
}

// Slugs that exist in the API but have no description block at all
const undocSlugs = apiSlugs.filter(s => !describedKeys.has(s));

function report(title, rows, fmt) {
  if (!rows.length) {
    return;
  }
  console.log(`\n${title} (${rows.length}):`);
  for (const r of rows) {
    console.log(`  ${fmt(r)}`);
  }
}

console.log('=== Demo / API parity report ===');
console.log(`API components: ${apiSlugs.length}`);
report(
  'Slugs with NO description block',
  undocSlugs.map(s => ({ s })),
  r => r.s,
);
report(
  'Stories that do NOT wire their *_KNOBS (no Storybook controls)',
  unwiredStories.map(s => ({ s })),
  r => r.s,
);
report(
  'Inputs/outputs MISSING a description (blank API-ref cell)',
  missingDesc,
  r => `${r.slug}.${r.name} [${r.kind}]`,
);
if (process.argv.includes('--advisory')) {
  report(
    'Inputs with NO interactive knob (advisory)',
    missingKnob,
    r => `${r.slug}.${r.name} : ${r.type}`,
  );
}
report(
  'Demo instances NOT binding a knob (control silently ignored)',
  unboundKnobs,
  r => `${r.slug}.${r.name} [instance ${r.index}/${r.total}]`,
);
report(
  'Demo controls MISSING a label (English input name in every locale)',
  missingLabel,
  r => `${r.slug}.${r.name}`,
);
report('STALE knobs (no matching input)', staleKnob, r => `${r.slug}.${r.name}`);
report(
  'STALE descriptions (no matching input/output/method)',
  staleDesc,
  r => `${r.slug}.${r.name}`,
);

const hardFailures =
  missingDesc.length +
  staleKnob.length +
  staleDesc.length +
  unwiredStories.length +
  undocSlugs.length +
  unboundKnobs.length +
  missingLabel.length;
console.log(
  `\nSummary: ${missingDesc.length} missing descriptions, ${missingKnob.length} missing knobs (advisory), ${staleKnob.length} stale knobs, ${staleDesc.length} stale descriptions, ${undocSlugs.length} undocumented slugs, ${unwiredStories.length} unwired stories, ${unboundKnobs.length} unbound demo knobs, ${missingLabel.length} unlabelled controls.`,
);
process.exitCode = hardFailures > 0 ? 1 : 0;
