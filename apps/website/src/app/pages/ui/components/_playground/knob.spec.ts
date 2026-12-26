import type { ComponentKnobs } from '@eagami/ui-knobs';

import type { ApiProp, ComponentApi } from '@app/data/ui-api.generated';

import {
  type PlaygroundKnob,
  buildKnobs,
  humanizeKnobName,
  initialKnobState,
  isKnobEnabled,
} from './knob';

function input(name: string, type: string, defaultValue: string): ApiProp {
  return { name, type, default: defaultValue, required: false, twoWay: false };
}

function api(...inputs: ApiProp[]): ComponentApi {
  return { selector: 'ea-input', inputs, outputs: [], methods: [] };
}

function knob(overrides: Partial<PlaygroundKnob> = {}): PlaygroundKnob {
  return { name: 'size', control: 'text', options: [], default: '', ...overrides };
}

describe('buildKnobs', () => {
  it('lists the args first, then controls without one, and skips events', () => {
    const spec: ComponentKnobs = {
      args: { label: 'Trail', size: 'md' },
      argTypes: {
        hint: { control: 'text' },
        size: { control: 'select', options: ['sm', 'md'] },
        changed: { action: 'changed' },
      },
    };

    const knobs = buildKnobs(spec, undefined);

    expect(knobs.map(k => k.name)).toEqual(['label', 'size', 'hint']);
    expect(knobs[1]).toMatchObject({ control: 'select', options: ['sm', 'md'] });
  });

  it('carries the control hints over', () => {
    const hints = { min: 1, max: 9, step: 2, maxLength: 1, unit: 'px', demoOnly: true };
    const condition = { arg: 'type', eq: 'password' };
    const spec: ComponentKnobs = {
      args: {},
      argTypes: { width: { control: 'number', cssVar: '--w', if: condition, ...hints } },
    };

    expect(buildKnobs(spec, undefined)[0]).toMatchObject({
      ...hints,
      cssVar: '--w',
      condition,
    });
  });

  it('infers a control from the arg, then from the input type', () => {
    const spec: ComponentKnobs = {
      args: { open: true, rows: 3, label: 'Trail' },
      argTypes: { disabled: {}, max: {}, hint: {} },
    };
    const inputs = api(
      input('disabled', 'boolean', 'false'),
      input('max', 'number', '5'),
      input('hint', 'string | undefined', 'undefined'),
    );

    const controls = buildKnobs(spec, inputs).map(k => [k.name, k.control]);

    expect(Object.fromEntries(controls)).toEqual({
      open: 'boolean',
      rows: 'number',
      label: 'text',
      disabled: 'boolean',
      max: 'number',
      hint: 'text',
    });
  });

  it.each([
    ['text', `'md'`, 'md'],
    ['text', 'undefined', ''],
    ['text', 'null', ''],
    ['boolean', 'true', true],
    ['boolean', 'false', false],
    ['boolean', '', false],
    ['number', '240', 240],
    ['number', 'DEFAULT_HEIGHT', 0],
  ] as const)('reads the default of a %s input from %j', (control, raw, value) => {
    const spec: ComponentKnobs = { args: {}, argTypes: { size: { control } } };

    const [built] = buildKnobs(spec, api(input('size', 'unknown', raw)));

    expect(built.default).toBe(value);
  });

  it.each([
    ['text', ''],
    ['boolean', false],
    ['number', 0],
  ] as const)('falls back to a blank %s default without API data', (control, value) => {
    const spec: ComponentKnobs = { args: {}, argTypes: { size: { control } } };

    expect(buildKnobs(spec, undefined)[0].default).toBe(value);
  });
});

describe('initialKnobState', () => {
  it('prefers samples, then args, then the default', () => {
    const knobs = ['a', 'b', 'c'].map(name => knob({ name, default: 'default' }));
    const spec: ComponentKnobs = { args: { a: 'arg', b: 'arg' }, argTypes: {} };

    expect(initialKnobState(knobs, spec, { a: 'sample' })).toEqual({
      a: 'sample',
      b: 'arg',
      c: 'default',
    });
  });

  it('keeps falsy samples and args', () => {
    const knobs = ['a', 'b'].map(name => knob({ name, default: true }));
    const spec: ComponentKnobs = { args: { a: true, b: false }, argTypes: {} };

    expect(initialKnobState(knobs, spec, { a: false })).toEqual({ a: false, b: false });
  });
});

describe('isKnobEnabled', () => {
  it('enables a knob with no condition', () => {
    expect(isKnobEnabled(knob(), {})).toBe(true);
  });

  it('follows the knob its condition names', () => {
    const equal = knob({ condition: { arg: 'type', eq: 'password' } });
    const unequal = knob({ condition: { arg: 'type', neq: 'password' } });

    expect(isKnobEnabled(equal, { type: 'password' })).toBe(true);
    expect(isKnobEnabled(equal, { type: 'text' })).toBe(false);
    expect(isKnobEnabled(unequal, { type: 'password' })).toBe(false);
    expect(isKnobEnabled(unequal, { type: 'text' })).toBe(true);
  });
});

describe('humanizeKnobName', () => {
  it.each([
    ['showPasswordToggle', 'Show Password Toggle'],
    ['aria-label', 'Aria label'],
  ])('spaces out %s', (name, label) => {
    expect(humanizeKnobName(name)).toBe(label);
  });
});
