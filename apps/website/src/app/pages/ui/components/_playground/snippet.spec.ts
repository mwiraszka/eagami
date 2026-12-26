import type { KnobState, PlaygroundKnob } from './knob';
import {
  childElement,
  dataMember,
  generateSnippet,
  iconComponentName,
  literal,
  quoted,
  raw,
  typedPlaceholderAttribute,
} from './snippet';
import { textKnob } from './text-knob';

function knob(name: string, overrides: Partial<PlaygroundKnob> = {}): PlaygroundKnob {
  return { name, control: 'text', options: [], default: '', ...overrides };
}

describe('literals', () => {
  it('escapes quotes and backslashes in text', () => {
    expect(quoted(`a 'b' \\ c`)).toBe(`'a \\'b\\' \\\\ c'`);
  });

  it('keeps an array of plain values on one line', () => {
    expect(literal(['a', 1, true, null])).toBe(`['a', 1, true, null]`);
  });

  it('writes one object per line, indenting nested arrays', () => {
    const tree = [{ label: 'Trees', children: [{ label: 'Oak' }] }, { label: 'Ferns' }];

    expect(literal(tree)).toBe(
      [
        '[',
        `  { label: 'Trees', children: [`,
        `    { label: 'Oak' },`,
        '  ] },',
        `  { label: 'Ferns' },`,
        ']',
      ].join('\n'),
    );
  });

  it('drops undefined members and keeps null ones', () => {
    expect(literal({ a: undefined, b: null })).toBe('{ b: null }');
  });

  it('writes raw code unquoted', () => {
    expect(dataMember('item', { icon: raw('StarIconComponent') })).toBe(
      'item = { icon: StarIconComponent };',
    );
  });

  it('writes typed placeholder hints as an array binding', () => {
    expect(typedPlaceholderAttribute(['Oak', `Bird's nest`])).toBe(
      `[typedPlaceholder]="['Oak', 'Bird\\'s nest']"`,
    );
  });
});

describe('iconComponentName', () => {
  it.each([
    ['search', 'SearchIconComponent'],
    ['arrow-up-right', 'ArrowUpRightIconComponent'],
  ])('names the class of %s', (slug, name) => {
    expect(iconComponentName(slug)).toBe(name);
  });
});

describe('childElement', () => {
  it('leaves out unset attributes', () => {
    expect(childElement('ea-tab', [false, '', 'label="One"'])).toBe(
      '<ea-tab label="One" />',
    );
  });

  it('keeps an element with one attribute on one line', () => {
    expect(childElement('ea-tab', ['label="One"'], 'Text')).toBe(
      '<ea-tab label="One">Text</ea-tab>',
    );
  });

  it('puts several attributes on a line each', () => {
    const attributes = ['label="One"', 'disabled'];

    expect(childElement('ea-tab', attributes)).toBe(
      '<ea-tab\n  label="One"\n  disabled />',
    );
    expect(childElement('ea-tab', attributes, 'Text')).toBe(
      '<ea-tab\n  label="One"\n  disabled>\n  Text\n</ea-tab>',
    );
  });
});

describe('generateSnippet', () => {
  function markup(
    knobs: PlaygroundKnob[],
    state: KnobState,
    extras?: Parameters<typeof generateSnippet>[4],
  ): string {
    return generateSnippet('ea-input', false, knobs, state, extras).markup;
  }

  it('leaves out defaults, unset values and demo-only controls', () => {
    const knobs = [
      knob('size', { default: 'md' }),
      knob('hint'),
      knob('invalid', { control: 'boolean', default: false, demoOnly: true }),
    ];

    expect(markup(knobs, { size: 'md', hint: '', invalid: true })).toBe('<ea-input />');
  });

  it('binds booleans and numbers, and writes text as plain attributes', () => {
    const knobs = [
      knob('label'),
      knob('disabled', { control: 'boolean', default: false }),
      knob('rows', { control: 'number', default: 0 }),
    ];

    expect(markup(knobs, { label: 'Trail', disabled: true, rows: 3 })).toBe(
      '<ea-input\n  label="Trail"\n  [disabled]="true"\n  [rows]="3" />',
    );
  });

  it('writes a value turned off when the default is on', () => {
    const knobs = [knob('showGrid', { control: 'boolean', default: true })];

    expect(markup(knobs, { showGrid: false })).toBe('<ea-input [showGrid]="false" />');
  });

  it('writes the accessible name under its alias', () => {
    expect(markup([knob('ariaLabel')], { ariaLabel: 'Trail' })).toBe(
      '<ea-input aria-label="Trail" />',
    );
  });

  it('binds icons to their component class', () => {
    expect(markup([knob('icon', { control: 'icon' })], { icon: 'map-pin' })).toBe(
      '<ea-input [icon]="MapPinIconComponent" />',
    );
  });

  it('writes colors as custom properties', () => {
    const knobs = [knob('color', { control: 'color', cssVar: '--ea-input-color' })];

    const snippet = generateSnippet('ea-input', false, knobs, { color: '#123456' });

    expect(snippet).toEqual({
      markup: '<ea-input />',
      css: 'ea-input {\n  --ea-input-color: #123456;\n}',
    });
  });

  it('writes projected text even at its default', () => {
    expect(markup([textKnob('Save')], { text: 'Save' })).toBe(
      '<ea-input>Save</ea-input>',
    );
  });

  it('adds extra attributes and indents child markup', () => {
    const extras = {
      extraAttributes: ['[options]="options"'],
      childMarkup: '<b>\n\n  Oak\n</b>',
    };

    expect(markup([], {}, extras)).toBe(
      '<ea-input [options]="options">\n  <b>\n\n    Oak\n  </b>\n</ea-input>',
    );
  });

  it('puts a directive on a host element', () => {
    const knobs = [knob('position', { default: 'top' })];

    expect(generateSnippet('eaTooltip', true, knobs, { position: 'top' }).markup).toBe(
      '<div eaTooltip></div>',
    );
    expect(generateSnippet('eaTooltip', true, knobs, { position: 'left' }).markup).toBe(
      '<div\n  eaTooltip\n  position="left">\n</div>',
    );
  });

  it('never repeats a directive selector that an attribute carries', () => {
    const knobs = [knob('eaTooltip')];

    expect(generateSnippet('eaTooltip', true, knobs, { eaTooltip: 'Hi' }).markup).toBe(
      '<div eaTooltip="Hi"></div>',
    );
  });
});
