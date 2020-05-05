import { Component, OnInit, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';

@Component({
  selector: 'app-user-documentation',
  templateUrl: './user-documentation.component.html',
  styleUrls: ['./user-documentation.component.scss']
})
export class UserDocumentationComponent implements OnInit {



  filenames = [
    "assets/pdfs/referential_addin.pdf",
    "assets/pdfs/market_addin.pdf",
    "assets/pdfs/pricing_addin.pdf",
    "assets/pdfs/deals_addin.pdf",
  ]

  index = 0
  constructor(public dialogRef: MatDialogRef<UserDocumentationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    ) { }

  ngOnInit() {
    this.index = this.data
  }

}
