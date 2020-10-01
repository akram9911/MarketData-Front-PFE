import { Component, OnInit, ViewChild } from "@angular/core";
import { DssField } from "./models/field-mapping.model";
import { ExportType } from "mat-table-exporter";
import { FieldMappingService } from "./services/field-mapping.service";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { HttpHeaders } from "@angular/common/http";
import { AddComponent } from "./dialogs/add/add.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { takeUntil } from "rxjs/operators";
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-field-mapping",
  templateUrl: "./field-mapping.component.html",
  styleUrls: ["./field-mapping.component.scss"],
})
export class FieldMappingComponent extends BasicCRUDComponent {
  constructor(
    private _dssService: FieldMappingService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar
  ) {
    super(dialog, _sss, titleService, snackBarNotification);
    this.displayedColumns = [
      "DssDescription",
      "FieldName",
      "ExtractionTemplate",
      "FieldType",
      "Active",
      "Operations",
    ];
    this.title = "Market Data Dss Fields Mapping";
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._dssService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(response.body);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._dssService);
        },
        (err) => {
          this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Delete(element: DssField) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Edit(element: DssField) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: element,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Audit(element: DssField) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element,
      },
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result.status == DialogResponseStatus.Success) {
        this.getPagedList(null);
      } else {
        //Notification
      }
    });
  }
}
