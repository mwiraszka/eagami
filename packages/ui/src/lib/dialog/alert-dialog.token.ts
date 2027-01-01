import { InjectionToken } from '@angular/core';

/** Content that needs its `<ea-dialog>` announced as an alert dialog. */
export interface AlertDialog {
  /** Id of the element whose text describes the dialog, or null when it has none. */
  descriptionId(): string | null;
}

/** Provided by a component that renders its `<ea-dialog>` as an alert dialog. */
export const ALERT_DIALOG = new InjectionToken<AlertDialog>('ALERT_DIALOG');
