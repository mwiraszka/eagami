# Contributing

Conventions for the eagami monorepo.

## Layout

- `packages/ui/`: `@eagami/ui`, the Angular component library and Storybook
- `apps/website/`: [eagami.com](https://eagami.com), the marketing site and live docs

The website consumes the library via `"@eagami/ui": "workspace:*"`, aliased through tsconfig directly to the library's source at `packages/ui/src/public-api` (and `@eagami/ui/router` to `packages/ui/router/src/public-api`). The website's build compiles the library source as part of its own bundle, with Storybook being the canonical workbench for component-in-isolation work.

## Getting set up

```bash
git clone https://github.com/mwiraszka/eagami.git
cd eagami
pnpm install
```

Requires Node.js 20+ and pnpm 10+ (the repo's `packageManager` field handles the pnpm version automatically).

## Commands

All run from the monorepo root.

```bash
pnpm dev                # website + Storybook together
pnpm site               # website dev server (http://localhost:4444)
pnpm storybook          # Storybook
pnpm test               # library and website tests
pnpm lint               # lint every package
pnpm format             # prettier every package
pnpm build              # build every workspace package

pnpm regen-docs         # regenerate the website's generated API and changelog data
pnpm ui check-parity    # every input/output has a description, knob, and story wiring, and every demo control a label
pnpm website check-i18n # every website locale file carries the same keys
pnpm ui check-tokens    # the framework integration guides match the token source
pnpm ui check-changelog # the release's changelog entry follows the conventions below
pnpm ui check-css-order # SCSS declarations follow the property order below
pnpm ui check-angular-apis # no NgClass, @HostListener or @HostBinding in the library
pnpm ui check-icon-tags # every icon has search tags in every library locale

pnpm ui <script>        # run any script in @eagami/ui
pnpm website <script>   # run any script in the website
```

## Branching and releases

Every branch that lands on `main` is a release. Two valid prefixes:

- **`website-vX.Y.Z`** for website-only changes. Bump `apps/website/package.json` to `X.Y.Z`, update `apps/website/CHANGELOG.md`. Merge → Vercel prod deploy + `website-vX.Y.Z` GitHub tag/release.
- **`ui-vA.B.C-website-vX.Y.Z`** for any library change. Library releases must always pair with a website version bump so the live site picks up the new library code with its own tag and changelog. Bump both `package.json` files and update both CHANGELOGs in the same PR. Merge → npm publish + `ui-vA.B.C` + `website-vX.Y.Z` tags/releases + Vercel deploy.

Plain `vX.Y.Z` and standalone `ui-vX.Y.Z` are not allowed; CI rejects them.

The website bump in a combined PR is usually a patch, with a one-line `### Changed` entry like `- Pick up @eagami/ui v1.3.0`. If substantial website changes ship in the same PR, the pickup folds into the larger website bump.

Dependabot PRs aren't merged directly. When cutting a release branch, locally pull in the pending dependabot bumps you want, then bump versions and CHANGELOGs as one PR. Dependabot auto-closes its PRs when the underlying bumps land on `main`.

## Changelog entries

Each package keeps its own changelog (`packages/ui/CHANGELOG.md`, `apps/website/CHANGELOG.md`); there is no root one. The release workflow publishes the entry verbatim as the GitHub release notes, so entries are written for the people using the package:

- Group entries under `### Added`, `### Changed`, or `### Fixed`, and omit a section with nothing in it. Removals belong under `### Changed`
- Breaking entries come first within `### Changed`, prefixed `**Breaking:**`
- Open with a present-tense verb (`Add`, `Fix`, `Prevent`, `Ensure`) and vary it, rather than starting every line the same way
- One sentence per entry, ending in a period, and no em-dashes
- User-facing changes only. Lockfile syncs, tooling, and CI work stay out, unless they are the entire release, in which case keep the entry short and high level
- A brand-new component gets a single consolidated entry, never one per input or variant
- Footer links compare tags: `.../compare/ui-v1.2.0...ui-v1.3.0` for the library, `.../compare/website-v1.1.0...website-v1.2.0` for the website

`pnpm ui check-changelog` enforces the mechanical half of that (sections, opening verb, single sentence, trailing period) against the entry a release is about to ship. If it rejects a verb that is genuinely the right word, add it to the list in [check-changelog-format.mjs](packages/ui/scripts/check-changelog-format.mjs) in the same PR.

## Commits

- Conventional: `feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `style:`, `test:`
- Bare prefix, no scopes (never `feat(ui):`)
- Lowercase after the prefix, single line
- One commit per concern; split unrelated work

## Pull requests

- Title is the branch name (e.g. `website-v1.3.0`, `ui-v1.3.0-website-v1.2.5`)
- Body is the release notes: paste the version's CHANGELOG entries verbatim (both entries for a combined `ui-v...-website-v*` PR, each under its own heading)
- CI must be green before merge

## Adding a new component

Use this checklist when creating a brand-new component. Skip nothing; partial coverage breaks the assumption that every component has stories, a website demo, and a11y tests.

**Library (`packages/ui/`)**

- [ ] Create `packages/ui/src/lib/<slug>/<slug>.component.{ts,html,scss}` (kebab-case slug, `ea-<slug>` selector)
- [ ] Standalone component with `ChangeDetectionStrategy.OnPush`
- [ ] Inputs/outputs as signals (`input()`, `model()`, `output()`); reach for RxJS only when streams are genuinely needed
- [ ] If form-like (exposes `errorMsg` / `hint`): follow the field-message pattern in [InputComponent](packages/ui/src/lib/input/input.component.ts) (icon + `role="alert"`, `var(--text-helper-*)` typography, `var(--color-error-default)` colour)
- [ ] Implement the matching [WAI-ARIA APG pattern](https://www.w3.org/WAI/ARIA/apg/patterns/): correct roles/states/properties, full keyboard support (roving tabindex, arrows with RTL awareness, Home/End, Escape, Enter/Space), focus trapping and restoration for modal surfaces, live regions for async and validation state, `aria-hidden` on decorative elements, and an accessible name for every interactive element (localized defaults for built-in controls, an `aria-label` input for consumer-named ones)
- [ ] No hard-coded color literals in `.scss`; tokens only (`packages/ui/src/styles/tokens/_colors.scss`)
- [ ] Add `<slug>.component.stories.ts`: cover every variant, state, size, and edge case (loading, error, empty, RTL where relevant)
- [ ] Add `<slug>.component.spec.ts`: interaction tests, ARIA assertions, edge cases. No `any` casts
- [ ] Add `<slug>.component.a11y.spec.ts` with `vitest-axe` assertions for each meaningful rendered state (default, error, disabled, expanded)
- [ ] Export from `packages/ui/src/public-api.ts` in the component block (the file is grouped: shared modules, then components, then icons)
- [ ] Run `pnpm ui test`, `pnpm ui lint`, `pnpm ui build-storybook`; all must pass

**Website (`apps/website/`)**

- [ ] Add an entry to `apps/website/src/app/data/ui-components.ts` (alphabetical by slug), and the component's display name under `ui.component.names` in every locale file
- [ ] Add the route in `apps/website/src/app/app.routes.ts` under `ui/components/<slug>` with `loadComponent` pointing at the per-component page
- [ ] Create `apps/website/src/app/pages/ui/components/<slug>/<slug>-demo-page.component.{ts,html,scss}` (selector `web-<slug>-demo-page`) demonstrating every variant
- [ ] Follow [Demo pages](#demo-pages): everything the demo shows is visible and editable in its controls
- [ ] All demo strings go through i18n in every locale file under `apps/website/src/app/i18n/messages/` (the set grows over time; mirror whatever `*.ts` files exist)
- [ ] Run `pnpm regen-docs` and commit the regenerated `apps/website/src/app/data/*.generated.ts` files; the pre-push hook blocks the push without them
- [ ] Run `pnpm site` (or `pnpm dev` for the site plus Storybook) and visit `http://localhost:4444/ui/components/<slug>` to verify the demo renders in light and dark mode

**Release**

- [ ] Bump `packages/ui/package.json` and `apps/website/package.json` to the matching `ui-vA.B.C-website-vX.Y.Z` versions
- [ ] Add a single consolidated `### Added` entry per CHANGELOG (library and website), naming the component once; do not break out individual inputs or variants
- [ ] Update the footer comparison links in both CHANGELOGs

## Changing a component

Three surfaces stay in sync:

1. The component at `packages/ui/src/lib/<name>/`
2. Stories at `<name>.component.stories.ts` (cover new variants and inputs)
3. The website's per-component demo at `apps/website/src/app/pages/ui/components/<slug>/<slug>-demo-page.component.html` (add a demo per variant, with i18n strings in every locale file, and keep to [Demo pages](#demo-pages))

Tests live alongside as `<name>.component.spec.ts` and `<name>.component.a11y.spec.ts`. For accessibility, ARIA, and form-field plumbing patterns, follow [InputComponent](packages/ui/src/lib/input/input.component.ts) and [DropdownComponent](packages/ui/src/lib/dropdown/dropdown.component.ts).

Accessibility is release-blocking: changes must keep the component conformant with WCAG 2.2 AA and its WAI-ARIA APG pattern, and the axe suites must stay green. Anything that alters roles, names, keyboard behavior, or announcements needs a matching update to the README's Accessibility section and the website's accessibility page if it affects the claims made there.

## Demo pages

Component demos are for people to play with, so nothing a demo shows is hard-coded. Sample content only seeds the controls: every item, option, label, piece of text and data value in the preview has a visible, editable control, and every list can gain and lose rows.

- **Lists** (avatars, options, tabs, menu items, breadcrumbs): keep the items in `DemoRows` and project a `web-demo-rows-editor`, with one field per input an item takes
- **Tables of values** (heatmap, data table, chart series): keep them in `DemoGrid` and project a `web-demo-grid-editor`, with one input per cell. A large number of values is a reason to lay the inputs out well, not to leave them out
- **Text in a slot** (a dialog's header, an alert's message): add a `demoTextKnob` or `textKnob`
- **Labels**: every control has one under `ui.component.playground.knobLabels` in every locale file. `pnpm ui check-parity` fails on a control without
- **Languages**: sample content follows a language switch. `DemoRows` and `DemoGrid` already do; hold knob values in `injectKnobState` and anything else a visitor edits in `demoState`, never in a plain `signal` seeded from the messages
- **Subjects**: sample content, in demos and Storybook alike, draws on varied everyday things a personal, hobby, school or small-business site would recognise (hikes, books, weather, disk space), each demo its own. Only the candlestick chart is about finance
- The generated code and the reset button follow the edited content, not the samples
- Bounds keep to values that make sense, in the component as well as the control: an avatar group always shows at least one avatar, and the last tab cannot be removed

The only exceptions are the trigger that opens an overlay, and data too long to edit row by row, such as the virtual list's, which gets controls for its length and its text instead.

## Code conventions

- Standalone components with `ChangeDetectionStrategy.OnPush`
- Signals (`input()`, `model()`, `output()`, `signal()`, `computed()`); reach for RxJS only when something genuinely needs streams
- Native class bindings (`[class]`, `[class.name]`) rather than `NgClass`, and the `host` metadata rather than `@HostListener` or `@HostBinding`. `pnpm ui check-angular-apis` fails on any of them in `packages/ui/src/lib`
- Icon search tags are grouped by locale: an icon's `tags` array has a `// <locale>` comment for every message file in `packages/ui/src/lib/i18n/messages` (English first, then the rest alphabetically), each followed by at least one tag. `pnpm ui check-icon-tags` fails on a missing, empty or misordered group, so adding a locale to the library means tagging every icon in it
- Re-export values with `export *` in `packages/ui/src/public-api.ts` and the `index.ts` files it names, never `export { name }`. The bundler treats a file that re-exports a value by name as part of every page importing from it, which once put the whole library in the website's first download. The size budget in `apps/website/angular.json` fails the build if that comes back
- Selector prefix: `ea-` for library, `web-` for website
- No inline styles; everything in `.scss`
- No hard-coded color literals in component SCSS; use the tokens in `packages/ui/src/styles/tokens/_colors.scss` or `apps/website/src/styles/_variables.scss`
- Brand colours are derivable from a single hex via the OKLCH pipeline in `packages/ui/src/lib/palette/`. The default `--color-primary-*` and `--color-secondary-*` scales in `_colors.scss` are the un-themed fallback; consumers can replace either ramp at runtime by passing a `palette` to `provideEagamiUi`. When touching colour tokens, keep the two paths in sync: any new `--color-brand-*` role added in `_colors.scss` should be mapped in `palette.types.ts` (`PaletteRoles`) and `apply-palette.ts`, and the contrast assertions in `validate-palette.ts` should be extended to cover it
- Never give a fill the same colour as the fill it sits on. A solid `--color-bg-*` token is only for a surface placed directly on the page; anything painted on top of another fill (an icon tile in a row, a card holding inputs, a chip on a card) uses a `--web-color-wash*` token instead, a translucent wash of its own text colour that differs from whatever is beneath it in both themes. Hover a row with a border rather than a fill when its children already carry fills. Floating overlays (chat bubbles, toasts, badges) can land on any surface, so they take an inverse or accent colour rather than a surface token
- No `any` casts in tests; type your mocks (`@ts-expect-error` is fine for accessing private/protected members)
- Spacing values: `1, 2, 4, 8, 12, 16, 24, 32, 48, 64` only

### Type scale

A component's `size` input sets its base font-size to the matching token: `2xs` to `var(--font-size-2xs)`, through `xl` to `var(--font-size-xl)`. A consumer override may sit in front (`var(--ea-button-font-size, var(--font-size-md))`) as long as it falls back to that token. Text below the body line inside the component is a fixed fraction of the base, from one scale:

| Role | Size | Used for |
| --- | --- | --- |
| Secondary | `0.875em` | Labels, legends, secondary values |
| Helper | `0.8125em` | Hint and error messages |
| Caption | `0.75em` | Axis ticks, weekday headers, compact meta |
| Micro | `0.625em` | Dense inline tags in pickers |

Glyphs and icons sized at or above `1em` are exempt. `src/styles/type-scale.spec.ts` enforces both rules as part of `pnpm ui test`.

### CSS/SCSS property order

Declarations within a rule are grouped by category, in this order, so every stylesheet reads the same way:

1. **Display and positioning**: `z-index`, `position`, `top`/`right`/`bottom`/`left`, `overflow`, `opacity`, `visibility`, `display`
2. **Flexbox and grid**: `flex`, `flex-direction`, `align-items`, `justify-content`, `gap`, `grid-template-*`
3. **Box model**: `box-sizing`, `width`, `height`, `padding`, `margin`, `aspect-ratio`
4. **Typography**: `font-size`, `font-weight`, `line-height`, `text-align`, `letter-spacing`, `font-family`
5. **Colour and borders**: `border`, `border-radius`, `outline`, `box-shadow`, `background`, `color`, `filter`
6. **Interaction**: `cursor`, `pointer-events`, `user-select`, `appearance`, `resize`
7. **Animation**: `transition`, `transform`, `animation-*`, `will-change`, `transform-origin`
8. **Miscellaneous**: `content`, `quotes`, `page-break-inside`

Custom properties, at-rules, and nested selectors are exempt. `pnpm ui check-css-order` checks the declarations your branch adds on top of `main`, since the stylesheets predate the rule; the full ordered list of properties lives in [check-css-property-order.mjs](packages/ui/scripts/check-css-property-order.mjs).

## Reporting issues

Open one at https://github.com/mwiraszka/eagami/issues. Include a minimal reproduction for bugs; describe the use case for API suggestions.
