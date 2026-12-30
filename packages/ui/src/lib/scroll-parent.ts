/** The nearest element from `start` up that scrolls vertically, or the page's own scroller. */
export function scrollParent(start: Element | null, document: Document): Element {
  for (let el = start; el; el = el.parentElement) {
    if (
      el.scrollHeight > el.clientHeight &&
      /auto|scroll/.test(getComputedStyle(el).overflowY)
    ) {
      return el;
    }
  }
  return document.scrollingElement ?? document.documentElement;
}

/** The part of the viewport that `scroller` shows its content in. */
export function scrollView(scroller: Element): { top: number; bottom: number } {
  const { documentElement, scrollingElement } = scroller.ownerDocument;
  const height = documentElement.clientHeight;
  if (scroller === scrollingElement || scroller === documentElement) {
    return { top: 0, bottom: height };
  }
  const { top, bottom } = scroller.getBoundingClientRect();
  return { top: Math.max(0, top), bottom: Math.min(height, bottom) };
}
