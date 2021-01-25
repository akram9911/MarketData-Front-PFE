import { Component, OnInit, ViewChild } from "@angular/core";
import { EmergencyLevel } from "./models/emergencylevel.model";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { EmergencyLevelService } from "./services/emergency-level.service";
import { Title } from "@angular/platform-browser";
import { DetailsComponent } from "./dialogs/details/details.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { ExportType } from "mat-table-exporter";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { SecurityClaimData } from "projects/Security/src/app/security-claims/models/security-claim-data.model";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import * as Strings from "../_helpers/helpers";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { takeUntil } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-emergency-level",
  templateUrl: "./emergency-level.component.html",
  styleUrls: ["./emergency-level.component.scss"],
})
export class EmergencyLevelComponent extends BasicCRUDComponent {
  IssuperAdmin: boolean = false;

  constructor(
    private _elService: EmergencyLevelService,
    private titleService: Title,
    private dialog: MatDialog,
    private _authService: AuthenticationService,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route : ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Emergency Levels";
    this.displayedColumns = this.columns = ["Label", "Operations"];
  }

  ngOnInit() {
    super.ngOnInit();
    if (this._authService.currentUserValue) {
      if (
        this._authService.currentUserValue.QR.roles.includes(Strings.SuperAdmin)
      ) {
        this.IssuperAdmin = true;
      } else {
        this.IssuperAdmin = false;
      }
    }
    this.getPagedList(null);
  }

  /**
   * Get paginated result set of Directions.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    super.getPagedList(event);

    this._elService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._elService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Details(element: EmergencyLevel) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        columns: this.displayedColumns,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Audit(element: EmergencyLevel) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element,
      },
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Opération effectuée !");
      } else if (result === 0) {
        this.ShowNotification("Opération echouée !");
      }
    });
  }

  Edit(element: EmergencyLevel) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: element,
        columns: this.displayedColumns,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Modification effectuée");
      } else if (result === 0) {
        this.ShowNotification("Erreur");
      }
    });
  }

  Delete(element: EmergencyLevel) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Opération réussie");
      } else if (result === 0) {
        this.ShowNotification("Impossible de supprimer");
      }
    });
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {
        columns: this.displayedColumns,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Opération effectuée");
      } else if (result === 0) {
        this.ShowNotification("Erreur !");
      }
    });
  }
}
