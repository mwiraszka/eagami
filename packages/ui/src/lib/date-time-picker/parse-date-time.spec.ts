import { parseDateTimeInput } from './parse-date-time';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function parse(text: string, locale = 'en-GB', labels = { am: 'AM', pm: 'PM' }) {
  return parseDateTimeInput(text, { locale, monthNames: MONTHS }, labels);
}

describe('parseDateTimeInput', () => {
  const date = new Date(2026, 3, 15);

  it.each([
    '15 Apr 2026 14:30',
    '15 Apr 2026, 14.30',
    '15 April 2026 at 2:30 pm',
    'April 15, 2026 2:30 PM',
    '15/04/2026 14h30',
    '15.04.26 14:30',
    '2026-04-15T14:30',
    '20260415 14:30',
    '١٥/٠٤/٢٠٢٦ ١٤:٣٠',
  ])('reads the date and the time in "%s"', text => {
    const entry = parse(text);

    expect(entry).toEqual({ date, time: { hours: 14, minutes: 30, seconds: 0 } });
  });

  it('reads seconds', () => {
    const entry = parse('15 Apr 2026 14:30:05');

    expect(entry?.time).toEqual({ hours: 14, minutes: 30, seconds: 5 });
  });

  it('reads an hour alone when it is marked as one', () => {
    const entry = parse('15 Apr 2026 2 pm');

    expect(entry).toEqual({ date, time: { hours: 14, minutes: 0, seconds: 0 } });
  });

  it('reads the period labels of the locale', () => {
    const entry = parse('15 Apr 2026 2:30 e.h.', 'en-GB', { am: 'f.h.', pm: 'e.h.' });

    expect(entry?.time).toEqual({ hours: 14, minutes: 30, seconds: 0 });
  });

  it.each(['15 Apr 2026', '15.04.2026', '15. 4. 2026', '2026-04-15'])(
    'leaves the time out of "%s"',
    text => {
      const entry = parse(text);

      expect(entry).toEqual({ date, time: null });
    },
  );

  it.each([
    '',
    'soon',
    '14:30',
    '31 Feb 2026 14:30',
    '15 Apr 2026 25:00',
    '15 Apr 2026 25h',
  ])('finds no date and time in "%s"', text => {
    const entry = parse(text);

    expect(entry).toBeNull();
  });
});
