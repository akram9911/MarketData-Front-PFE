import { Component, OnInit } from "@angular/core";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { VersionService } from "./service/version.service";
import { MatDialog, MatSnackBar, MatTableDataSource } from "@angular/material";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Title } from "@angular/platform-browser";
import { Version } from "./models/version.model";
import { AddComponent } from "./dialogs/add/add.component";
import {
  DialogResponseStatus,
  DialogResponse,
} from "src/app/core/ui/models/dialog-response.model";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { takeUntil } from "rxjs/operators";


@Component({
  selector: 'app-documentation-version',
  templateUrl: './documentation-version.component.html',
  styleUrls: ['./documentation-version.component.scss']
})
export class DocumentationVersionComponent extends BasicCRUDComponent {
  categories: Version[] = [];

  constructor(
    private _versionService: VersionService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar
  ) {
    super(dialog, _sss, _title, snackbarService);
    this.title = "Documentation Versions";
    this.displayedColumns = ["Name","DocumentID", "Operations"];
  }

  ngOnInit() {
    //base ngOnInit
    super.ngOnInit();
    this.getAll();
    this.IsPagedComponent = false;
  }

  getAll() {
    super.getAll();
    this.isLoadingResults = true;
    let result = this._versionService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource<Version>(res);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
        },
        (err) => {
          this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
          super.ShowNotification(err.statusText);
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
        element: element,
        title: this.title,
      },
      EditComponent,
      (result: DialogResponse) => {
        console.log("result.statussssss", result.status)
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
        element: element,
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
        element: element,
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
