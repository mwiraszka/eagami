import { type EnvironmentProviders, provideZonelessChangeDetection } from '@angular/core';

// Angular 21 and later default to zoneless, so the specs run without zone.js
// to prove the components work in such apps
export default [provideZonelessChangeDetection()] satisfies EnvironmentProviders[];
