import { Component, Inject, OnInit } from "@angular/core";
import {
  MatSnackBarRef as MatSnackBarRef,
  MAT_SNACK_BAR_DATA as MAT_SNACK_BAR_DATA,
} from "@angular/material/snack-bar";

@Component({
  selector: "app-error-dialog",
  templateUrl: "./error-dialog.component.html",
  styleUrls: ["./error-dialog.component.scss"],
})
export class ErrorDialogComponent {
  constructor(
    public snackBarRef: MatSnackBarRef<ErrorDialogComponent>,
    @Inject(MAT_SNACK_BAR_DATA) public data: any
  ) {}
}
