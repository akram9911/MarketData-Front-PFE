import { Component, OnInit, ViewChild } from "@angular/core";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { QuantitativeResearchType } from "./models/quantitativeResearchType.model";
import { QuantitativeResearchTypeService } from "./services/quantitativeResearchType.service";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import * as Strings from "../_helpers/helpers";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AddComponent } from "./dialogs/add/add.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { Title } from "@angular/platform-browser";
import { takeUntil } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-qr-type",
  templateUrl: "./qr-type.component.html",
  styleUrls: ["./qr-type.component.scss"],
})
export class QuantitativeResearchTypeComponent extends PswCRUDComponent {
  IssuperAdmin = false;

  constructor(
    private _qrTypeService: QuantitativeResearchTypeService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _authService: AuthenticationService,
    private _sss: SidebarStateService,
    private titleService: Title,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Quantitative Research Types";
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
    super.getPagedList();

    this._qrTypeService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._qrTypeService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Edit(element: QuantitativeResearchType) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element,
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

  Delete(element: QuantitativeResearchType) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element,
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
