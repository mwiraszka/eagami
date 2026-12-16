import { EMPTY, type Observable } from 'rxjs';

import { Injectable, inject } from '@angular/core';
import { type PreloadingStrategy, type Route, Router } from '@angular/router';

import { routes } from './app.routes';

/**
 * Fetches pages in the background ahead of a click, a section at a time: the
 * top-level pages everywhere, and the many documentation pages, which bring in
 * most of the component library, only once a visitor is reading the documentation.
 */
@Injectable({ providedIn: 'root' })
export class SectionPreloadingStrategy implements PreloadingStrategy {
  private readonly router = inject(Router);

  // The router asks again after every navigation for the pages not fetched yet
  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    const inDocs = /^\/ui(?![\w-])/.test(this.router.url);
    return inDocs || routes.includes(route) ? load() : EMPTY;
  }
}
