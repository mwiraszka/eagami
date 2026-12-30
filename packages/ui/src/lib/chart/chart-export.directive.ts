import { DOCUMENT, Directive, ElementRef, type Signal, inject } from '@angular/core';

import { chartSvg, pngFrom } from './chart-image';

/** What a chart can be saved as: an image of it, or its data as comma-separated values. */
export type ChartFileFormat = 'png' | 'svg' | 'csv';

/** Options for a chart's file. */
export interface ChartFileOptions {
  /** Name of the file, without its extension; the chart's accessible name otherwise. */
  name?: string;
  /** Any CSS color behind an image, or `transparent`; the color behind the chart otherwise. */
  background?: string;
  /** How many pixels a PNG has to each of the page's, 2 by default. */
  scale?: number;
}

/** A chart's data as rows of cells, the first of them the headings. */
export type ChartTable = readonly (readonly (string | number | null | undefined)[])[];

// Quoted wherever a comma, a quote or a line break would end the cell early. Text that a
// spreadsheet would run as a formula is held back from it by an apostrophe
function csvCell(cell: string | number | null | undefined): string {
  if (typeof cell === 'number') {
    return isFinite(cell) ? String(cell) : '';
  }
  const text = (cell ?? '').replace(/^(?=[=+@\t\r]|-(?![\d.]))/, "'");
  return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
}

/** Saving to a file, shared by every chart. */
@Directive()
export abstract class ChartExport {
  private readonly chartHost = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly page = inject(DOCUMENT);

  protected abstract readonly label: Signal<string>;

  // The numbers themselves, not as formatted for reading
  protected abstract exportTable(): ChartTable;

  /**
   * Downloads the chart as it looks now, as a `png` or `svg` image with its legend,
   * colors and fonts, or downloads its data as `csv`.
   */
  async save(format: ChartFileFormat, options: ChartFileOptions = {}): Promise<void> {
    const url = URL.createObjectURL(await this.toFile(format, options));
    const link = this.page.createElement('a');
    link.href = url;
    link.download = `${this.fileName(options.name)}.${format}`;
    link.click();
    URL.revokeObjectURL(url);
  }

  /** Gives what `save` would download, to upload or share instead. */
  async toFile(format: ChartFileFormat, options: ChartFileOptions = {}): Promise<Blob> {
    if (format === 'csv') {
      const rows = this.exportTable().map(row => row.map(csvCell).join(','));
      // The mark tells a spreadsheet that the file is UTF-8
      return new Blob([`\uFEFF${rows.join('\r\n')}\r\n`], {
        type: 'text/csv;charset=utf-8',
      });
    }
    const svg = await chartSvg(this.chartHost.nativeElement, options.background);
    return format === 'png'
      ? pngFrom(svg, options.scale ?? 2)
      : new Blob([svg.markup], { type: 'image/svg+xml' });
  }

  private fileName(name: string | undefined): string {
    const labelledBy = this.chartHost.nativeElement
      .querySelector('[aria-labelledby]')
      ?.getAttribute('aria-labelledby')
      ?.split(/\s+/)
      .map(id => this.page.getElementById(id)?.textContent?.trim())
      .filter(Boolean)
      .join(' ');
    // Without the characters one system or another keeps out of file names
    const usable = (name || labelledBy || this.label())
      .replace(/[\\/:*?"<>|\p{Cc}\s]+/gu, ' ')
      .trim();
    return usable || 'chart';
  }
}
