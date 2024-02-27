import { Component, OnInit } from "@angular/core";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Title } from "@angular/platform-browser";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { Tag } from "./models/tag.model";
import { TagService } from "./service/tag.service";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { takeUntil } from "rxjs/operators";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-documentation-tags",
  templateUrl: "./documentation-tags.component.html",
  styleUrls: ["./documentation-tags.component.scss"],
})
export class DocumentationTagsComponent extends PswCRUDComponent {
  tags: Tag[] = [];
  isAdmin: SecurityClaim;

  constructor(
    private _tagService: TagService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _authService: AuthenticationService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Documentation Tags";
    this.displayedColumns = this.columns = ["Name", "Operations"];
  }

  ngOnInit() {
    // base ngOnInit
    super.ngOnInit();
    this.getAll();
    this.IsPagedComponent = false;
  }

  getAll() {
    this.isAdmin = this._authService.currentUserValue.claims.filter(
      (c) =>
        c.ClaimProject.Name == "platformdocs" &&
        c.ClaimOperation.Name === "update"
    )[0];
    super.getAll();
    this._tagService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource<Tag>(res);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
          super.ShowNotification(" No records ");
        }
      );
  }

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: any) {
    super.Dialog(
      {
        element,
        title: this.title,
      },
      EditComponent,
      (result: DialogResponse) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getAll();
        }
      }
    );
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: any) {
    super.Dialog(
      {
        element,
        title: this.title,
      },
      AuditComponent,
      (result: DialogResponse) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getAll();
        }
      },
      "80%"
    );
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: any) {
    super.Dialog(
      {
        element,
        title: this.title,
      },
      DeleteComponent,
      (result: DialogResponse) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getAll();
        }
      }
    );
  }

  /**
   * Add Dialog
   */
  Add() {
    super.Dialog(
      { title: this.title },
      AddComponent,
      (result: DialogResponse) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getAll();
        }
      }
    );
  }
}
