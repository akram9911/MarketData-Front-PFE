import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { Component, OnInit, ViewChild } from "@angular/core";
import { User } from "./models/user.model";
import { UserService } from "./services/user.service";
import { DetailsComponent } from "./dialogs/details/details.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { Title } from "@angular/platform-browser";
import { ExportType } from "mat-table-exporter";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import * as Strings from "../_helpers/helpers";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { takeUntil } from "rxjs/operators";
import * as _ from 'lodash';
import { PSWTableDataSource } from 'src/app/core/extensions/PSWTableDataSource';
import { ActivatedRoute } from "@angular/router";


@Component({
  selector: "app-users",
  templateUrl: "./users.component.html",
  styleUrls: ["./users.component.scss"],
})
export class UsersComponent extends BasicCRUDComponent {


  IssuperAdmin: boolean = false;


  constructor(
    private _uService: UserService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _authService: AuthenticationService,
    private _sss: SidebarStateService,
    route : ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Users";
    this.displayedColumns = this.columns = [
      "Login",
      "Email",
      "Active",
      "Role.Name",
      "RequestType.Name",
      "Operations",
    ];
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

    this._uService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
         // this.listData = new PSWTableDataSource(response.body, this.sort);
          this.listData.data = response.body
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._uService);
        },
        (err) => {
          this.listData.data = []
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Details(element: User) {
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

  Audit(element: User) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element,
      },
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("User restored");
      }
    });
  }

  Edit(element: User) {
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
        this.ShowNotification("User edited");
      }
    });
  }

  Delete(element: User) {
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
        this.ShowNotification("User deleted");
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
        this.ShowNotification("User added");
      } else if (result === 0) {
        this.ShowNotification("An error occured !");
      }
    });
  }
}
