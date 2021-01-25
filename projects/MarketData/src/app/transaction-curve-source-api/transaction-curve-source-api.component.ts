import { Component, OnInit, ViewChild } from '@angular/core';
import { TransactionCurveSourceApi } from './models/curve-source-api.model';
import { CruveSourceApiService } from './services/cruve-source-api.service';
import { AddComponent } from './dialogs/add/add.component';
import { DeleteComponent } from './dialogs/delete/delete.component';
import { EditComponent } from './dialogs/edit/edit.component';
import { AuditComponent } from './dialogs/audit/audit.component';
import { MatTableDataSource, MatPaginator, MatSort, PageEvent, MatDialog, MatSnackBar } from '@angular/material';
import { ExportType } from 'mat-table-exporter';
import { Title } from '@angular/platform-browser';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { HttpHeaders } from '@angular/common/http';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { BasicCRUDComponent } from 'src/app/core/ui/components/basic-crud/basic-crud.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-transaction-curve-source-api',
  templateUrl: './transaction-curve-source-api.component.html',
  styleUrls: ['./transaction-curve-source-api.component.scss']
})
export class TransactionCurveSourceApiComponent extends BasicCRUDComponent {

  constructor(
    private _curveSourceService : CruveSourceApiService,
    private dialog: MatDialog,
    private _sss : SidebarStateService,
    private snackBarNotification: MatSnackBar,
    private titleService: Title,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Transaction Curve Source API";
    this.displayedColumns = this.columns = [
      "Type",
      "SourceApi",
      "Operations"
    ];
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
    this._curveSourceService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        response => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._curveSourceService);
        },
        err => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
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
