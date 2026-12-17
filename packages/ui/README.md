<h1 align="center">Eagami UI</h1>

<p align="center">
  <img src="assets/logo.png" alt="Eagami UI logo" width="150" height="150" />
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@eagami/ui"><img src="https://img.shields.io/npm/v/@eagami/ui.svg" alt="npm version" /></a>
  <a href="https://github.com/mwiraszka/eagami/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@eagami/ui.svg" alt="license" /></a>
  <a href="https://main--6a14a63d5cab2ebad17871ff.chromatic.com"><img src="https://img.shields.io/badge/Storybook-FF4785?logo=storybook&logoColor=white" alt="Storybook" /></a>
  <a href="https://eagami.com/ui/accessibility"><img src="https://img.shields.io/badge/WCAG%202.2%20AA-axe--core%20tested-0b7261" alt="WCAG 2.2 AA, tested with axe-core" /></a>
</p>

`@eagami/ui` is a lightweight, accessible Angular component library and design system. Sensible defaults out of the box, with a fully customizable design to fit any brand.

<p align="center">
  <a href="https://eagami.com/ui">Documentation</a> · <a href="https://eagami.com/ui/components">Components</a> · <a href="https://eagami.com/ui/icons">Icons</a><br />
  <a href="https://eagami.com/ui/design-tokens">Design tokens</a> · <a href="https://eagami.com/ui/theme-builder">Theme builder</a> · <a href="https://eagami.com/ui/i18n">Internationalization</a> · <a href="https://eagami.com/ui/accessibility">Accessibility</a>
</p>

## Why Eagami UI

**Themes to your brand.** Give it one color per role and it generates a full, contrast-checked palette.

**Lightweight.** No runtime dependencies, no CSS framework, and standalone side-effect-free components, so your app bundles only what it imports.

**Accessible and localized.** Every component meets WCAG 2.2 AA with full keyboard support and its own axe-core test suite. Built-in text ships in 15 languages you can switch at runtime.

**Yours to own.** Plain Angular and CSS with no lock-in: read, copy, or fork any component like the rest of your app.

**Modern Angular.** Signals and native control flow throughout, with SSR-safe rendering, prerendering, and hydration.

## Install

```bash
ng add @eagami/ui
```

The schematic installs the package and registers the global stylesheet, the fonts, and `provideStaleBuildReload()`. To wire it up by hand, see [Setup](https://eagami.com/ui/setup).

## Use

```ts
import { ButtonComponent } from '@eagami/ui';

@Component({
  imports: [ButtonComponent],
  template: `<ea-button (clicked)="save()">Save</ea-button>`,
})
export class MyComponent {
  save() {}
}
```

## Theme

Pass one color per role to `provideEagamiUi`:

```ts
bootstrapApplication(AppComponent, {
  providers: [
    provideEagamiUi({
      palette: {
        primary: { base: '#2563eb' },
        secondary: { base: '#f97316' },
      },
    }),
  ],
});
```

Focus rings follow the primary color. When the brand hue reads as an error or a warning, give focus a color of its own with `focus: { base: '#2563eb' }` in the same `palette`.

Everything else is a CSS custom property you can override. See [Design tokens](https://eagami.com/ui/design-tokens).

## Forms

Every form component binds to signal forms, reactive forms and template-driven forms. In a [signal form](https://angular.dev/guide/forms/signals/overview), `[formField]` also carries the field's required, disabled and read-only state, its limits and its errors:

```ts
import { FormField, FormRoot, email, form, required } from '@angular/forms/signals';

@Component({
  imports: [ButtonComponent, FormField, FormRoot, InputComponent],
  template: `
    <form [formRoot]="signup">
      <ea-input label="Email" [formField]="signup.email" />
      <ea-button type="submit">Sign up</ea-button>
    </form>
  `,
})
export class SignupComponent {
  readonly model = signal({ email: '' });
  readonly signup = form(
    this.model,
    path => {
      required(path.email);
      email(path.email, { message: 'Enter an address like ada@example.com' });
    },
    { submission: { action: async field => save(field().value()) } },
  );
}
```

A `message` on a validator replaces the component's built-in text, and `errorMessages` on the component replaces both.

Two components need a different binding, because of how Angular types `[formField]`:

- A date picker with `mode="range"` takes `[formField]="$any(trip.dates)"`.
- A range slider whose limits aren't 0 and 100 binds its value alone: `[min]="0" [max]="500" [(value)]="filters.price().value"`.

`showErrorsOn` sets when form components show a validation error:

- `'change'` (the default): once the user changes the field and leaves it, or submits the form. A field the user tabs past stays quiet, and a new error waits until focus leaves the field.
- `'blur'`: as soon as the user leaves the field, even unchanged, while a new error still waits until focus leaves the field.
- `'touch'`: as soon as the user leaves the field, even unchanged, and live while they edit it after that.

Set it app-wide with `forms`, or on a single field with the `showErrorsOn` input every form component takes:

```ts
provideEagamiUi({ forms: { showErrorsOn: 'touch' } });
```

## Deploys

A tab left open across a deploy still runs the old build, so the next page it lazy loads asks for a file the deploy removed. `provideStaleBuildReload()` from `@eagami/ui/router` loads that page in full on the new build instead, and tries only once:

```ts
bootstrapApplication(AppComponent, {
  providers: [provideRouter(routes), provideStaleBuildReload()],
});
```

Pass `version` and `onReport` to log how each reload turned out, and check `isStaleBuildReloadError(error)` to keep the error it answered out of your error reporting.

## Testing

`<ea-dialog>` and `<ea-drawer>` are built on the native `<dialog>` element, and `@eagami/ui/testing` keeps them working in jsdom, which lacks `showModal()`, `close()` and `getAnimations()`. Call `installNativeDialogShim()` once from your test setup file:

```ts
import { installNativeDialogShim } from '@eagami/ui/testing';

installNativeDialogShim();
```

## Links

<p align="center">
  <a href="CHANGELOG.md">Changelog</a> · <a href="MIGRATION.md">v4.x migration guide</a> · <a href="https://github.com/mwiraszka/eagami/blob/main/SUPPORT.md">Support</a> · <a href="https://github.com/mwiraszka/eagami/blob/main/LICENSE">License</a>
</p>
