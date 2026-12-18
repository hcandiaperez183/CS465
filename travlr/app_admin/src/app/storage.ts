import { InjectionToken } from '@angular/core';

// Lets services ask for "browser storage" instead of touching localStorage directly
export const BROWSER_STORAGE = new InjectionToken<Storage>('Browser Storage', {
  providedIn: 'root',
  factory: () => localStorage
});