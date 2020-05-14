import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material';
import { AddComponent } from './dialogs/add/add.component';

@Component({
  selector: 'app-client-documentation',
  templateUrl: './client-documentation.component.html',
  styleUrls: ['./client-documentation.component.scss']
})
export class ClientDocumentationComponent implements OnInit {
  title = "";
  /**
   * Mat Table DataSource
   */
  /**
   * Spinner running boolean flag
   */
  isLoadingResults: boolean = false;
  /**
   * Empty data boolean flag
   */
  isEmptyResults: boolean = false;
  /**
   * Displayed columns in the MAT Table
   */

  expanded = true;



  constructor(private dialog : MatDialog) { }

  ngOnInit() {
  }


  /**
   * Add Dialog
   */
  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {

    });
  }

}
