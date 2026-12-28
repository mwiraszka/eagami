import { type PopoverPlacement, computePopoverPosition } from './popover-positioning';

const VIEWPORT = { width: 1000, height: 800 };
const PANEL = { width: 200, height: 300 };

function anchorAt(left: number, top: number) {
  return { left, top, width: 100, height: 40, right: left + 100, bottom: top + 40 };
}

function place(placement: PopoverPlacement, left = 400, top = 400) {
  return computePopoverPosition(anchorAt(left, top), PANEL, VIEWPORT, { placement });
}

describe('Side placements lined up with an edge of the anchor', () => {
  it.each<[PopoverPlacement, number, number]>([
    ['right-start', 504, 400],
    ['right-end', 504, 140],
    ['left-start', 196, 400],
    ['left-end', 196, 140],
  ])('puts %s beside the anchor', (placement, left, top) => {
    const position = place(placement);

    expect(position).toMatchObject({ left, top, placement });
  });

  it('flips to the other side at the edge of the viewport, keeping its alignment', () => {
    const position = place('right-start', 850);

    expect(position).toMatchObject({ left: 646, top: 400, placement: 'left-start' });
  });

  it('lies over the anchor when neither side has room', () => {
    const position = computePopoverPosition(
      anchorAt(110, 400),
      PANEL,
      { width: 375, height: 800 },
      { placement: 'right-start' },
    );

    expect(position).toMatchObject({ left: 167, placement: 'right-start' });
  });

  it('slides up when it would run past the bottom', () => {
    const position = place('right-start', 400, 700);

    expect(position.top).toBe(492);
  });
});
