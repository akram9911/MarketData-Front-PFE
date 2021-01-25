import { Component, OnInit, ViewChild } from "@angular/core";
import { ProjectType } from "./models/projectType.model";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { ExportType } from "mat-table-exporter";
import { ProjectTypeService } from "./services/projectType.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { SecurityClaimData } from "projects/Security/src/app/security-claims/models/security-claim-data.model";
import * as Strings from "../_helpers/helpers";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { Title } from "@angular/platform-browser";
import { takeUntil } from 'rxjs/operators';
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-project",
  templateUrl: "./project.component.html",
  styleUrls: ["./project.component.scss"],
})
export class ProjectComponent extends BasicCRUDComponent {
  IssuperAdmin: boolean = false;

  constructor(
    private _projectTypeService: ProjectTypeService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _authService: AuthenticationService,
    private _sss: SidebarStateService,
    private titleService: Title,
    route : ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Projects";
    this.displayedColumns = this.columns = ["TypeName", "Project.Name", "Operations"];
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
    this._projectTypeService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._projectTypeService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Edit(element: ProjectType) {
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
        this.ShowNotification("Succeed");
      } else if (result === 0) {
        this.ShowNotification("Error !");
      }
    });
  }

  Delete(element: ProjectType) {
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
        this.ShowNotification("Succeed");
      } else if (result === 0) {
        this.ShowNotification("Error !");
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
        this.ShowNotification("Succeed");
      } else if (result === 0) {
        this.ShowNotification("Error !");
      }
    });
  }
}
