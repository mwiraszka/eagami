const SVG_NS = 'http://www.w3.org/2000/svg';

// Room around the chart in px, as its outermost labels can reach past its box
const MARGIN = 12;

// What a stylesheet can set on a shape or its text, written onto each as an attribute
const SHAPE_PROPERTIES = [
  // Before the paints, whose own transparency adds to theirs
  'fill-opacity',
  'stroke-opacity',
  'fill',
  'stroke',
  'stroke-width',
  'stroke-dasharray',
  'stroke-linecap',
  'stroke-linejoin',
  'opacity',
  'paint-order',
  'shape-rendering',
];
const TEXT_PROPERTIES = [
  'font-family',
  'font-size',
  'font-weight',
  'font-style',
  'letter-spacing',
  'text-anchor',
  'dominant-baseline',
];

/** A font a drawing uses, and what it is used for. */
interface FontUse {
  weights: Set<number>;
  text: Set<string>;
}

type FontUses = Map<string, FontUse>;

interface Paint {
  color: string;
  opacity: number;
}

/** Reads any CSS color as the plain hex and opacity that every SVG viewer knows. */
class Palette {
  private readonly read = new Map<string, Paint>();
  private readonly context: CanvasRenderingContext2D | null;

  constructor(document: Document) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1;
    this.context = canvas.getContext('2d', { willReadFrequently: true });
  }

  paint(css: string): Paint {
    let paint = this.read.get(css);
    if (!paint) {
      paint = this.resolve(css);
      this.read.set(css, paint);
    }
    return paint;
  }

  private resolve(css: string): Paint {
    if (!this.context) {
      return { color: css, opacity: 1 };
    }
    this.context.clearRect(0, 0, 1, 1);
    this.context.fillStyle = css;
    this.context.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = this.context.getImageData(0, 0, 1, 1).data;
    const hex = [r, g, b].map(channel => channel.toString(16).padStart(2, '0')).join('');
    return { color: `#${hex}`, opacity: a / 255 };
  }
}

function element(document: Document, name: string, attributes: Record<string, string>) {
  const el = document.createElementNS(SVG_NS, name);
  Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
  return el;
}

function firstFamily(fontFamily: string): string {
  return fontFamily
    .split(',')[0]
    .trim()
    .replace(/^["']|["']$/g, '');
}

function noteFont(fonts: FontUses, style: CSSStyleDeclaration, text: string): void {
  const family = firstFamily(style.fontFamily);
  const use = fonts.get(family) ?? { weights: new Set(), text: new Set() };
  use.weights.add(Number(style.fontWeight) || 400);
  Array.from(text).forEach(character => use.text.add(character));
  fonts.set(family, use);
}

/**
 * Redraws a chart as one SVG that needs nothing from the page: its own SVG with the
 * styles written in, and the text, swatches and bars it sets in HTML around that.
 */
class ChartDrawing {
  readonly fonts: FontUses = new Map();
  private readonly document: Document;
  private readonly view: Window;
  private readonly palette: Palette;
  private readonly origin: DOMRect;
  private gradients = 0;

  constructor(private readonly host: HTMLElement) {
    this.document = host.ownerDocument;
    this.view = this.document.defaultView!;
    this.palette = new Palette(this.document);
    const { left, top, width, height } = host.getBoundingClientRect();
    this.origin = new DOMRect(
      left - MARGIN,
      top - MARGIN,
      width + 2 * MARGIN,
      height + 2 * MARGIN,
    );
  }

  draw(background: string | undefined): SVGSVGElement {
    const width = Math.ceil(this.origin.width);
    const height = Math.ceil(this.origin.height);
    const root = element(this.document, 'svg', {
      xmlns: SVG_NS,
      width: `${width}`,
      height: `${height}`,
      viewBox: `0 0 ${width} ${height}`,
    }) as SVGSVGElement;
    const surface = this.palette.paint(background ?? this.surface());
    if (surface.opacity > 0) {
      root.append(this.rect(0, 0, width, height, 0, surface));
    }
    this.add(root, this.host);
    return root;
  }

  // The nearest color behind the chart, without which a dark theme's text would be lost
  // on a white page
  private surface(): string {
    for (let el: Element | null = this.host; el; el = el.parentElement) {
      const color = this.view.getComputedStyle(el).backgroundColor;
      if (this.palette.paint(color).opacity === 1) {
        return color;
      }
    }
    return 'white';
  }

  private add(root: SVGSVGElement, node: Node): void {
    if (node instanceof this.scope.Text) {
      this.addText(root, node);
      return;
    }
    if (!(node instanceof this.scope.Element) || this.isHidden(node)) {
      return;
    }
    if (node instanceof this.scope.SVGSVGElement) {
      this.addSvg(root, node);
      return;
    }
    this.addBox(root, node);
    node.childNodes.forEach(child => this.add(root, child));
  }

  private get scope(): typeof globalThis {
    return this.view as Window & typeof globalThis;
  }

  // Not displayed, or kept for screen readers alone in a box of a pixel
  private isHidden(el: Element): boolean {
    const style = this.view.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') {
      return true;
    }
    // A table keeps its full size there, and is clipped to nothing instead
    const { width, height } = el.getBoundingClientRect();
    return (
      (style.overflow === 'hidden' && width <= 1 && height <= 1) ||
      /^rect\(0(px)?,? 0(px)?,? 0(px)?,? 0(px)?\)$/.test(style.clip)
    );
  }

  private addSvg(root: SVGSVGElement, svg: SVGSVGElement): void {
    const { left, top } = svg.getBoundingClientRect();
    const copy = svg.cloneNode(true) as SVGSVGElement;
    const drawn = [svg, ...Array.from(svg.querySelectorAll('*'))];
    const copies = [copy, ...Array.from(copy.querySelectorAll('*'))];
    copies.forEach((el, i) => this.writeStyles(el, drawn[i]));
    copy.setAttribute('x', `${left - this.origin.left}`);
    copy.setAttribute('y', `${top - this.origin.top}`);
    copy.setAttribute('overflow', 'visible');
    root.append(copy);
  }

  private writeStyles(copy: Element, drawn: Element): void {
    const style = this.view.getComputedStyle(drawn);
    if (style.display === 'none') {
      copy.remove();
      return;
    }
    // Everything the page's own styles and scripts go by, none of it any use outside it
    Array.from(copy.attributes)
      .filter(({ name }) => /^(class|style|tabindex|aria-|data-|_ng|ng-)/.test(name))
      .forEach(({ name }) => copy.removeAttribute(name));
    if (!(drawn instanceof this.scope.SVGGraphicsElement)) {
      return;
    }
    SHAPE_PROPERTIES.forEach(property => {
      const value = style.getPropertyValue(property);
      if (!value) {
        return;
      }
      const isPaint = property === 'fill' || property === 'stroke';
      if (!isPaint || value === 'none' || value.startsWith('url(')) {
        copy.setAttribute(property, value.replaceAll('"', "'"));
        return;
      }
      const { color, opacity } = this.palette.paint(value);
      copy.setAttribute(property, opacity === 0 ? 'none' : color);
      if (opacity > 0 && opacity < 1) {
        const own = Number(style.getPropertyValue(`${property}-opacity`) || 1);
        copy.setAttribute(`${property}-opacity`, `${opacity * own}`);
      }
    });
    if (drawn instanceof this.scope.SVGTextElement) {
      this.writeFont(copy, style, drawn.textContent ?? '');
    }
  }

  private writeFont(el: Element, style: CSSStyleDeclaration, text: string): void {
    noteFont(this.fonts, style, text);
    TEXT_PROPERTIES.forEach(property => {
      const value = style.getPropertyValue(property);
      if (value) {
        el.setAttribute(property, value.replaceAll('"', "'"));
      }
    });
  }

  private rect(
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    paint: Paint,
  ): Element {
    return element(this.document, 'rect', {
      x: `${x}`,
      y: `${y}`,
      width: `${width}`,
      height: `${height}`,
      rx: `${radius}`,
      fill: paint.color,
      ...(paint.opacity < 1 && { 'fill-opacity': `${paint.opacity}` }),
    });
  }

  // A swatch, a legend's line or the bar of a color scale
  private addBox(root: SVGSVGElement, el: Element): void {
    if (el === this.host) {
      return;
    }
    const style = this.view.getComputedStyle(el);
    const box = el.getBoundingClientRect();
    const radius = Math.min(
      parseFloat(style.borderTopLeftRadius) || 0,
      box.width / 2,
      box.height / 2,
    );
    const place = [
      box.left - this.origin.left,
      box.top - this.origin.top,
      box.width,
      box.height,
      radius,
    ] as const;
    const gradient = this.addGradient(root, style.backgroundImage);
    if (gradient) {
      root.append(this.rect(...place, { color: gradient, opacity: 1 }));
      return;
    }
    const paint = this.palette.paint(style.backgroundColor);
    if (paint.opacity > 0) {
      root.append(this.rect(...place, paint));
    }
  }

  // A color scale's bar runs sideways, its colors evenly spaced unless they say where
  private addGradient(root: SVGSVGElement, image: string): string | null {
    const stops = /^linear-gradient\((.*)\)$/.exec(image)?.[1].split(/,(?![^(]*\))/);
    if (!stops) {
      return null;
    }
    const direction = /^(-?[\d.]+deg|to )/.test(stops[0].trim()) ? stops.shift() : '';
    const id = `ea-chart-gradient-${this.gradients++}`;
    const backwards = /270deg|-90deg|to left/.test(direction ?? '');
    const gradient = element(this.document, 'linearGradient', {
      id,
      x1: backwards ? '1' : '0',
      x2: backwards ? '0' : '1',
    });
    stops.forEach((stop, i) => {
      const [, css, offset] = /^(.*?)(?:\s+([\d.]+%))?$/.exec(stop.trim()) ?? [];
      const { color, opacity } = this.palette.paint(css);
      gradient.append(
        element(this.document, 'stop', {
          offset: offset ?? `${(i / Math.max(1, stops.length - 1)) * 100}%`,
          'stop-color': color,
          'stop-opacity': `${opacity}`,
        }),
      );
    });
    root.append(gradient);
    return `url(#${id})`;
  }

  private addText(root: SVGSVGElement, node: Text): void {
    const parent = node.parentElement;
    if (!parent || !node.data.trim()) {
      return;
    }
    const style = this.view.getComputedStyle(parent);
    const { color, opacity } = this.palette.paint(style.color);
    const rtl = style.direction === 'rtl';
    for (const { text, box } of this.lines(node)) {
      const written = style.textTransform === 'uppercase' ? text.toUpperCase() : text;
      const el = element(this.document, 'text', {
        x: `${(rtl ? box.right : box.left) - this.origin.left}`,
        // Where a line's baseline sits in it, near enough for any typeface
        y: `${(box.top + box.bottom) / 2 - this.origin.top + parseFloat(style.fontSize) * 0.35}`,
        fill: color,
        direction: style.direction,
        ...(opacity < 1 && { 'fill-opacity': `${opacity}` }),
      });
      this.writeFont(el, style, written);
      el.setAttribute('text-anchor', 'start');
      el.removeAttribute('dominant-baseline');
      el.textContent = written;
      root.append(el);
    }
  }

  // The text as it wraps, which SVG text does not do by itself
  private lines(node: Text): { text: string; box: DOMRect }[] {
    const lines: { text: string; box: DOMRect }[] = [];
    const range = this.document.createRange();
    for (const { index, 0: word } of node.data.matchAll(/\S+\s*/g)) {
      range.setStart(node, index);
      range.setEnd(node, index + word.trimEnd().length);
      const box = range.getBoundingClientRect();
      const line = lines.at(-1);
      if (line && Math.abs(line.box.top - box.top) < box.height / 2) {
        line.text += word;
        const left = Math.min(line.box.left, box.left);
        const right = Math.max(line.box.right, box.right);
        line.box = new DOMRect(left, line.box.top, right - left, line.box.height);
      } else {
        lines.push({ text: word, box });
      }
    }
    return lines.map(({ text, box }) => ({ text: text.trimEnd(), box }));
  }
}

function fontFaces(rules: CSSRuleList): CSSFontFaceRule[] {
  return Array.from(rules).flatMap(rule => {
    if (rule instanceof CSSFontFaceRule) {
      return [rule];
    }
    if (rule instanceof CSSImportRule) {
      return rule.styleSheet ? sheetFontFaces(rule.styleSheet) : [];
    }
    return rule instanceof CSSGroupingRule ? fontFaces(rule.cssRules) : [];
  });
}

function sheetFontFaces(sheet: CSSStyleSheet): CSSFontFaceRule[] {
  try {
    return fontFaces(sheet.cssRules);
  } catch {
    // A stylesheet from another site keeps its rules to itself
    return [];
  }
}

function covers(face: CSSStyleDeclaration, use: FontUse): boolean {
  const [from, to = from] = (face.getPropertyValue('font-weight') || '400')
    .replace('normal', '400')
    .replace('bold', '700')
    .split(' ')
    .map(Number);
  const ranges = (face.getPropertyValue('unicode-range') || 'U+0-10FFFF')
    .split(',')
    .map(range => {
      const [start, end = start] = range.trim().slice(2).split('-');
      return [
        parseInt(start.replaceAll('?', '0'), 16),
        parseInt(end.replaceAll('?', 'F'), 16),
      ];
    });
  return (
    [...use.weights].some(weight => weight >= from && weight <= to) &&
    [...use.text].some(character => {
      const code = character.codePointAt(0) ?? 0;
      return ranges.some(([start, end]) => code >= start && code <= end);
    })
  );
}

function asDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

// The page's web fonts, written into the drawing so that it looks the same anywhere. One
// that cannot be read leaves its text to the next typeface in line
async function embedFonts(document: Document, fonts: FontUses): Promise<string> {
  const faces = Array.from(document.styleSheets)
    .flatMap(sheetFontFaces)
    .filter(({ style }) => {
      const use = fonts.get(firstFamily(style.getPropertyValue('font-family')));
      return use && covers(style, use);
    });
  const written = await Promise.all(
    faces.map(async ({ style, parentStyleSheet }) => {
      const source = /url\(["']?([^"')]+)["']?\)/.exec(
        style.getPropertyValue('src'),
      )?.[1];
      if (!source) {
        return '';
      }
      try {
        const base = parentStyleSheet?.href ?? document.baseURI;
        const response = await fetch(new URL(source, base));
        if (!response.ok) {
          return '';
        }
        const data = await asDataUrl(await response.blob());
        const kept = ['font-family', 'font-weight', 'font-style', 'unicode-range']
          .map(property => [property, style.getPropertyValue(property)])
          .filter(([, value]) => value)
          .map(([property, value]) => `${property}:${value};`);
        return `@font-face{${kept.join('')}src:url(${data});}`;
      } catch {
        return '';
      }
    }),
  );
  return written.join('');
}

/** Draws a chart as a standalone SVG document, the size it is on the page and a margin. */
export async function chartSvg(
  host: HTMLElement,
  background?: string,
): Promise<{ markup: string; width: number; height: number }> {
  // Caught part way through its entrance, a chart would be drawn that way for good
  host.getAnimations?.({ subtree: true }).forEach(animation => {
    if (animation.effect?.getComputedTiming().endTime !== Infinity) {
      animation.finish();
    }
  });
  const drawing = new ChartDrawing(host);
  const svg = drawing.draw(background);
  const css = await embedFonts(host.ownerDocument, drawing.fonts);
  if (css) {
    const style = element(host.ownerDocument, 'style', {});
    style.textContent = css;
    svg.prepend(style);
  }
  return {
    markup: new XMLSerializer().serializeToString(svg),
    width: Number(svg.getAttribute('width')),
    height: Number(svg.getAttribute('height')),
  };
}

/** Paints a standalone SVG as a PNG, `scale` times its size for a sharp print. */
export async function pngFrom(
  { markup, width, height }: { markup: string; width: number; height: number },
  scale: number,
): Promise<Blob> {
  const url = URL.createObjectURL(new Blob([markup], { type: 'image/svg+xml' }));
  try {
    const image = new Image(width, height);
    image.src = url;
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = width * scale;
    canvas.height = height * scale;
    canvas.getContext('2d')?.drawImage(image, 0, 0, canvas.width, canvas.height);
    return await new Promise((resolve, reject) =>
      canvas.toBlob(
        blob =>
          blob ? resolve(blob) : reject(new Error('The chart could not be painted')),
        'image/png',
      ),
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}
