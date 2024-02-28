import { ErrorDialogComponent } from "./../../errors/error-dialog/error-dialog.component";
import { Injectable } from "@angular/core";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";

@Injectable({
  providedIn: "root",
})
export class ToastService {
  constructor(private snackbar: MatSnackBar) {}

  Open(title: string, content: string): void {
    /* this.snackbar.open(`${title}  ${content}`, 'Ok', {
      duration: 5000,
      horizontalPosition: "end",
      verticalPosition: "bottom",
    }); */

    this.snackbar.openFromComponent(ErrorDialogComponent, {
      duration: 2000,
      data: { status: title, message: content },
      horizontalPosition: "end",
      verticalPosition: "top",
      panelClass : ['error-panel']
    });
  }
}
