import { focusInside } from './focus-inside';

describe('focusInside', () => {
  let host: HTMLElement;

  function render(markup: string): void {
    host.innerHTML = markup;
  }

  beforeEach(() => {
    host = document.createElement('div');
    document.body.appendChild(host);
  });

  afterEach(() => host.remove());

  it('takes the first control, past the help button in the label', () => {
    render('<ea-field-label><button>Help</button></ea-field-label><input id="field" />');

    focusInside(host);

    expect(document.activeElement?.id).toBe('field');
  });

  it('takes the chosen radio of a group', () => {
    render(
      '<input type="radio" name="a" /><input type="radio" name="a" id="on" checked />',
    );

    focusInside(host);

    expect(document.activeElement?.id).toBe('on');
  });

  it('passes over disabled controls and those out of the tab order', () => {
    render(
      '<button disabled></button><button tabindex="-1"></button><input id="field" />',
    );

    focusInside(host);

    expect(document.activeElement?.id).toBe('field');
  });

  it('leaves focus alone when there is nothing to focus', () => {
    render('<span>Empty</span>');

    focusInside(host);

    expect(document.activeElement).toBe(document.body);
  });
});
