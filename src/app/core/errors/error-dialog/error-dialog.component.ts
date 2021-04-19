import { Component, Inject, OnInit } from '@angular/core';
import { MatSnackBarRef, MAT_DIALOG_DATA, MAT_SNACK_BAR_DATA } from '@angular/material';

@Component({
  selector: 'app-error-dialog',
  templateUrl: './error-dialog.component.html',
  styleUrls: ['./error-dialog.component.scss']
})
export class ErrorDialogComponent {

  constructor(
    public snackBarRef: MatSnackBarRef<ErrorDialogComponent>,
    @Inject(MAT_SNACK_BAR_DATA) public data: any
  ) {
    console.log(this.data)
  }


}
