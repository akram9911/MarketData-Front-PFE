import { Component, OnInit, ViewChild } from '@angular/core';
import { ProjectType } from './models/projectType.model';
import { ExportType } from 'mat-table-exporter';
import { ProjectTypeService } from './services/projectType.service';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { EditComponent } from './dialogs/edit/edit.component';
import { DeleteComponent } from './dialogs/delete/delete.component';
import { AddComponent } from './dialogs/add/add.component';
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
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.scss']
})
export class ProjectComponent implements OnInit {
  exportTypes = ExportType

  //Data Table Props
  listData: MatTableDataSource<ProjectType>;
  isLoadingResults: boolean = true;
  isEmptyResults: boolean = false;
  displayedColumns: string[] = ["Project", "Category", "Operations"];
  claims: SecurityClaim[] = [];
  claimsData: SecurityClaimData = null;
  IssuperAdmin: boolean = false;

  //Pagination & Sort
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = 10;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;
  values: string[] = [];

  expanded: boolean = false;

  constructor(
    private _projectTypeService: ProjectTypeService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _authService: AuthenticationService,
    private _sss : SidebarStateService,
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false)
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
    this.getList(null);
    this.listData = new MatTableDataSource([]);
    this.listData.paginator = this.paginator;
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
    this._projectTypeService.GetPagedList(this.pageIndex(), this.pageSize).subscribe(
      response => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response.body);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength();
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

  private updateLength(){
    this._projectTypeService.GetAll().subscribe(res => {
      this.length = res.length;
    });
  }

  applyFilter(filterValue) {
    this.listData.filter = filterValue.trim().toLowerCase();
  }

  Edit(element: ProjectType) {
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
        this.showNotification("Succeed");
      } else if (result === 0) {
        this.showNotification("Error !");
      }
    });
  }

  Delete(element: ProjectType) {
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
        this.showNotification("Succeed");
      } else if (result === 0) {
        this.showNotification("Error !");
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
        this.showNotification("Succeed");
      } else if (result === 0) {
        this.showNotification("Error !");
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
