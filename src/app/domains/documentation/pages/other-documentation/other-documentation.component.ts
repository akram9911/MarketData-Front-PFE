import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';

@Component({
  selector: 'app-other-documentation',
  templateUrl: './other-documentation.component.html',
  styleUrls: ['./other-documentation.component.scss']
})
export class OtherDocumentationComponent implements OnInit {

  constructor(public dialogRef: MatDialogRef<OtherDocumentationComponent>, @Inject(MAT_DIALOG_DATA) public data: any,) { }
  content = ""
  ngOnInit() {
  }

}
