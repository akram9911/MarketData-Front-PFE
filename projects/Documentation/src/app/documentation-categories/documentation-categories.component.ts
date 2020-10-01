import { Component, OnInit } from "@angular/core";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { CategoryService } from "./services/category.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Title } from "@angular/platform-browser";
import { Category } from "./models/category.model";
import { AddComponent } from "./dialogs/add/add.component";
import {
  DialogResponseStatus,
  DialogResponse,
} from "src/app/core/ui/models/dialog-response.model";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { takeUntil } from "rxjs/operators";
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: "app-documentation-categories",
  templateUrl: "./documentation-categories.component.html",
  styleUrls: ["./documentation-categories.component.scss"],
})
export class DocumentationCategoriesComponent extends BasicCRUDComponent {
  categories: Category[] = [];

  constructor(
    private _categoryService: CategoryService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar
  ) {
    super(dialog, _sss, _title, snackbarService);
    this.title = "Documentation Categories";
    this.displayedColumns = ["Code", "Name", "Operations"];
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
    this._categoryService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource<Category>(res);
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
