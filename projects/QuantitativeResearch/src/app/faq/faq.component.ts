import { Component, OnInit, ViewChild } from "@angular/core";
import { ExportType } from "mat-table-exporter";
import { Faq } from "./models/faq.model";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { SecurityClaimData } from "projects/Security/src/app/security-claims/models/security-claim-data.model";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import * as Strings from "../_helpers/helpers";
import { AddComponent } from "./dialogs/add/add.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { FaqService } from "./services/faq.service";
import { DetailComponent } from "./dialogs/detail/detail.component";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { Title } from "@angular/platform-browser";
import { takeUntil } from "rxjs/operators";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-faq",
  templateUrl: "./faq.component.html",
  styleUrls: ["./faq.component.scss"],
})
export class FaqComponent extends BasicCRUDComponent {
  IssuperAdmin: boolean = false;

  constructor(
    private _faqService: FaqService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _authService: AuthenticationService,
    private _sss: SidebarStateService,
    private titleService: Title,
    route : ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "FAQ Management";
    this.displayedColumns = this.columns = ["Subject", "ProjectType.TypeName", "Operations"];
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
   * Get paginated result set of FAQs.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    super.getPagedList(event);
    this._faqService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._faqService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Edit(element: Faq) {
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

  Delete(element: Faq) {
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
      }
    });
  }

  Details(element: Faq) {
    const dialogRef = this.dialog.open(DetailComponent, {
      data: {
        element: element,
      },
      width: "40%",
      height: "90%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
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
