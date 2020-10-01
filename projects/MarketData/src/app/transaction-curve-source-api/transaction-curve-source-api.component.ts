import { Component, OnInit, ViewChild } from '@angular/core';
import { TransactionCurveSourceApi } from './models/curve-source-api.model';
import { CruveSourceApiService } from './services/cruve-source-api.service';
import { AddComponent } from './dialogs/add/add.component';
import { DeleteComponent } from './dialogs/delete/delete.component';
import { EditComponent } from './dialogs/edit/edit.component';
import { AuditComponent } from './dialogs/audit/audit.component';
import { ExportType } from 'mat-table-exporter';
import { Title } from '@angular/platform-browser';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { HttpHeaders } from '@angular/common/http';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-transaction-curve-source-api',
  templateUrl: './transaction-curve-source-api.component.html',
  styleUrls: ['./transaction-curve-source-api.component.scss']
})
export class TransactionCurveSourceApiComponent implements OnInit {

  title = "Transaction Curve Source API";
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<TransactionCurveSourceApi>;
  /**
   * Spinner running boolean flag
   */
  isLoadingResults: boolean = true;
  /**
   * Empty data boolean flag
   */
  isEmptyResults: boolean = false;
  /**
   * Displayed columns in the MAT Table
   */
  displayedColumns: string[] = [
    "Type",
    "SourceApi",
    "Operations"
  ];

  /**
   * Paginator view child
   */
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  /**
   * Sort view child
   */
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = 100;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;


  /**
   * Exporter Enum --PROD ISSUE
   */
  exportTypes = ExportType


  constructor(
    private _curveSourceService : CruveSourceApiService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss : SidebarStateService,
  ) {}

  ngOnInit() {
    this.titleService.setTitle("CDG Capital - " + this.title);
    this.getPagedList(null);
    this._sss.setIsNavDisabled(false)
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
    this._curveSourceService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        response => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(response.body);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers);
        },
        err => {
          this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  /**
   * update the count of the total list (for pagination usage)
   * @param headers
   */
  private updateLength(headers: HttpHeaders) {
    if (headers.has("X-Total-Count-Found")) {
      this.length = Number(headers.get("X-Total-Count-Found"));
    } else {
      this._curveSourceService.GetAll().subscribe(data => {
        this.length = data.length;
      });
    }
  }

  /**
   * Update the pagination current index
   */
  private pageIndex(): number {
    if (this.paginator.pageIndex != null) {
      return this.paginator.pageIndex + 1;
    }
    return 1;
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Delete(element : TransactionCurveSourceApi) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data : {
        element : element
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Edit(element : TransactionCurveSourceApi) {
    const dialogRef = this.dialog.open(EditComponent, {
      data : {
        element : element
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Audit(element : TransactionCurveSourceApi) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data : {
        element : element
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result.status == DialogResponseStatus.Success) {
        this.getPagedList(null);
      }else{
        //Notification
      }
    });
  }

}
