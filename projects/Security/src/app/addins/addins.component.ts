import { Component, OnInit } from '@angular/core';
import { ExportType } from 'mat-table-exporter';
import { Addin } from './models/addin.model';
import { AddinService } from './services/addin.service';
import { Title } from '@angular/platform-browser';
import { AddComponent } from './dialogs/add/add.component';
import { EditComponent } from './dialogs/edit/edit.component';
import { DeleteComponent } from './dialogs/delete/delete.component';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-addins',
  templateUrl: './addins.component.html',
  styleUrls: ['./addins.component.scss']
})
export class AddinsComponent implements OnInit {

  exportTypes = ExportType

  //Data Table Props
  listData: MatTableDataSource<Addin>;
  isLoadingResults: boolean = true;
  isEmptyResults: boolean = false;
  displayedColumns: string[] = [
    "Id",
    "Name",
    "Version",
    "Operations"
  ];

  expanded: boolean = false;


  constructor(
    private _addinService: AddinService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss :SidebarStateService
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false)
    this.titleService.setTitle("CDG Capital - Addins");
    this.getAll();
  }

  getAll() {

    this._addinService.GetAll().subscribe(
      response => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response);
        this.isLoadingResults = false;
      },
      err => {
        this.listData = new MatTableDataSource([]);
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
    return event;
  }


  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Details(element: Addin) { }

  Audit(element: Addin) {
    // const dialogRef = this.dialog.open(AuditComponent, {
    //   data: {
    //     element: element
    //   },
    //   width: "80%"
    // });

    // dialogRef.afterClosed().subscribe(result => {
    //   if (result === 1) {
    //     this.getPagedList(null);
    //     this.showNotification("Tenor restored");
    //   }
    // });
  }

  Edit(element: Addin) {
     const dialogRef = this.dialog.open(EditComponent, {
       data: {
         element: element
       },
       width: "40%"
     });

     dialogRef.afterClosed().subscribe(result => {
       if (result === 1) {
         this.getAll();
       }
     });
  }

  Delete(element: Addin) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getAll();
      }
    });
  }

}
