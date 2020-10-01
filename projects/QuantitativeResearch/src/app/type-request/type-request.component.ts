import { Component, OnInit, ViewChild } from "@angular/core";
import { AddComponent } from "./dialogs/add/add.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { RequestType } from "./models/requestType.model";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { RequestTypeService } from "./services/requestType.service";
import { Title } from "@angular/platform-browser";
import { ExportType } from 'mat-table-exporter';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { SecurityClaim } from 'projects/Security/src/app/security-claims/models/security-claim.model';
import { SecurityClaimData } from 'projects/Security/src/app/security-claims/models/security-claim-data.model';
import * as Strings from '../_helpers/helpers';
import { AuthenticationService } from 'src/app/auth/services/authentication.service';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-type-request",
  templateUrl: "./type-request.component.html",
  styleUrls: ["./type-request.component.scss"]
})
export class TypeRequestComponent implements OnInit {
  exportTypes = ExportType

  //Data Table Props
  listData: MatTableDataSource<RequestType>;
  isLoadingResults: boolean = true;
  isEmptyResults: boolean = false;
  displayedColumns: string[] = ["Type", "Operations"];
  claims: SecurityClaim[] = [];
  claimsData: SecurityClaimData = null;
  IssuperAdmin: boolean = false;
  values: string[] = [];

  //Pagination & Sort
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = 10;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  expanded: boolean = false;

  constructor(
    private _trService: RequestTypeService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _authService: AuthenticationService,
    private _sss : SidebarStateService
  ) {}

  ngOnInit() {
    this.titleService.setTitle("CDG Capital - Types Demande");
    if (this._authService.currentUserValue) {
      this.claims = this._authService.currentUserValue.claims;
    }
    if ( this.claims !== []) {
      this.claims.forEach(element => {
        if (element.Datas.find(y => y.Key === Strings.Role)) {
          this.values.push(element.Datas.find(y => y.Key === Strings.Role).Value);
        }
      });

      if (this.values.includes(Strings.SuperAdmin)) {
        this.IssuperAdmin = true;
      } else {
        this.IssuperAdmin = false;
      }
    }
    this._sss.setIsNavDisabled(false)
    this.getList(null);
  }

  /**
   * Get paginated result set of Directions.
   * @param event
   */
  getList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }

    this._trService.GetAll().subscribe(
      response => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.length = response.length;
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
   * Update the pagination current index
   */
  private pageIndex(): number {
    if (this.paginator.pageIndex != null) return this.paginator.pageIndex + 1;
    return 1;
  }

  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Details(element: RequestType) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        columns: this.displayedColumns
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getList(null);
      }
    });
  }

  Audit(element: RequestType) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getList(null);
        this.showNotification("Type Demande restored");
      }
    });
  }

  Edit(element: RequestType) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: element,
        columns: this.displayedColumns
      },
      autoFocus: false,
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getList(null);
        this.showNotification("Type Demande edited");
      }
    });
  }

  Delete(element: RequestType) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element
      },
      autoFocus: false,
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getList(null);
        this.showNotification("Type Demande deleted");
      }
    });
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {
        columns: this.displayedColumns
      },
      autoFocus: false,
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getList(null);
        this.showNotification("Type Demande added");
      } else if (result === 0) {
        this.showNotification("An error occured !");
      }
    });
  }

  //Toast
  showNotification(message) {
    this.snackBarNotification.open(message, "Ok", {
      duration: 3000
    });
  }
}
