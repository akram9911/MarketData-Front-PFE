import { Component, OnInit, ViewChild } from "@angular/core";
import { EmergencyLevel } from "./models/emergencylevel.model";
import { EmergencyLevelService } from "./services/emergency-level.service";
import { Title } from "@angular/platform-browser";
import { DetailsComponent } from "./dialogs/details/details.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { ExportType } from 'mat-table-exporter';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { SecurityClaim } from 'projects/Security/src/app/security-claims/models/security-claim.model';
import { SecurityClaimData } from 'projects/Security/src/app/security-claims/models/security-claim-data.model';
import { AuthenticationService } from 'src/app/auth/services/authentication.service';
import * as Strings from '../_helpers/helpers';
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-emergency-level",
  templateUrl: "./emergency-level.component.html",
  styleUrls: ["./emergency-level.component.scss"]
})
export class EmergencyLevelComponent implements OnInit {
  exportTypes = ExportType

  //Data Table Props
  listData: MatTableDataSource<EmergencyLevel>;
  isLoadingResults: boolean = true;
  isEmptyResults: boolean = false;
  displayedColumns: string[] = ["Priority", "Operations"];

  //Pagination & Sort
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = 10;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;
  claims: SecurityClaim[] = [];
  claimsData: SecurityClaimData = null;
  IssuperAdmin: boolean = false;
  values: string[] = [];

  expanded: boolean = false;

  constructor(
    private _elService: EmergencyLevelService,
    private titleService: Title,
    private dialog: MatDialog,
    private _authService: AuthenticationService,
    private snackBarNotification: MatSnackBar,
    private _sss : SidebarStateService
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(false);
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

    this._elService.GetAll().subscribe(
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

  Details(element: EmergencyLevel) {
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

  Audit(element: EmergencyLevel) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.getList(null);
        this.showNotification("Opération effectuée !");
      } else if (result === 0) {
        this.showNotification("Opération echouée !");
      }
    });
  }

  Edit(element: EmergencyLevel) {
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
        this.showNotification("Modification effectuée");
      } else if (result === 0) {
        this.showNotification("Erreur");
      }
    });
  }

  Delete(element: EmergencyLevel) {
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
        this.showNotification("Opération réussie");
      } else if (result === 0) {
        this.showNotification("Impossible de supprimer");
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
        this.showNotification("Opération effectuée");
      } else if (result === 0) {
        this.showNotification("Erreur !");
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
