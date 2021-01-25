import { Component, OnInit, ChangeDetectorRef } from "@angular/core";
import {
  MatDialog,
  MatSnackBar,
  MatTreeFlattener,
  MatTreeFlatDataSource,
} from "@angular/material";
import { AddComponent, DocumentNode } from "./dialogs/add/add.component";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { Title } from "@angular/platform-browser";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { CategoryService } from "../documentation-categories/services/category.service";
import { DocumentService, GroupedDocument } from "./services/document.service";
import { Category } from "../documentation-categories/models/category.model";
import { DocumentDto } from "./models/document-dto.model";
import { FlatTreeControl } from "@angular/cdk/tree";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { takeUntil } from 'rxjs/operators';
import {Document} from './models/document.model';
import { AuthenticationService } from 'src/app/auth/services/authentication.service';
import { SecurityClaim } from 'projects/Security/src/app/security-claims/models/security-claim.model';
import { ActivatedRoute } from "@angular/router";

@Component({
  selector: "app-client-documentation",
  templateUrl: "./client-documentation.component.html",
  styleUrls: ["./client-documentation.component.scss"],
})
export class ClientDocumentationComponent extends BasicCRUDComponent {
  title = "";
  /**
   * Mat Table DataSource
   */
  /**
   * Spinner running boolean flag
   */
  isLoadingResults = true;
  /**
   * Empty data boolean flag
   */
  isEmptyResults = false;
  /**
   * Displayed columns in the MAT Table
   */

  expanded = true;
  categories: Category[] = [];
  documents: Document[] = [];
  selectedCategory: number = null;
  isEmpty: boolean = true;
  /**
   * check if document is draft
   */
  isDraft: boolean = false;
  isAdmin : SecurityClaim;

  constructor(
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private categoryService: CategoryService,
    private documentService: DocumentService,
    private _authService: AuthenticationService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Documentation";
  }

  ngOnInit() {
    //base ngOnInit
    super.ngOnInit();
    this.fillLists();
    this.IsPagedComponent = false;
  }

  fillLists(): void {
    this.isAdmin = this._authService.currentUserValue.claims
    .filter( c => c.ClaimProject.Name == "platformdocs" && c.ClaimOperation.Name === "update")[0];
    this.categoryService.GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.categories = res;
          this.isLoadingResults = false;
          this.isEmptyResults = false;
        },
        (err ) => {
          super.ShowNotification(" No records ");
          this.isLoadingResults = false;
          this.isEmptyResults = true;
        }
      );
  }

  documentListsByCategory(): void {
    this.documentService.GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.documents = res;
        },
        (err ) => {
          super.ShowNotification(err.statusText)
        }
      );
  }

  selectCategory(categoryId: number): void {
      this.selectedCategory = categoryId;
    this.isDraft = false;
  }

  Add() {
    super.Dialog(
      { title: this.title },
      AddComponent,
      (result: DialogResponse) => {
        if (result && result.status === DialogResponseStatus.Success) {
          this.getAll();
          this.selectedCategory = result.resultObject.CategoryID;
          this.isDraft = result.resultObject.IsDraft;
          this.isLoadingResults = false;
        }
      },
      "80%"
    );
  }

  Details(element: any): void {
    super.Dialog(
      { title: this.title, element: { id: element } },
      DetailsComponent,
      (result: DialogResponse) => {
        if (result && result.status === DialogResponseStatus.Success) {
          this.getAll();
        } else if (
          result &&
          result.status === DialogResponseStatus.EditCallback
        ) {
          this.Edit(result.callbackObject);
        } else if (
          result &&
          result.status === DialogResponseStatus.DeleteCallback
        ) {
          this.Delete(result.callbackObject);
        }
      },
      "90%"
    );
  }

  Edit(element: Document): void {
    super.Dialog(
      { title: this.title, element },
      EditComponent,
      (result: DialogResponse) => {
        if (result && result.status === DialogResponseStatus.Success) {
          this.getAll();
          this.isLoadingResults = false;
        }
      },
      "90%"
    );
  }

  Delete(element: Document): void {
    super.Dialog(
      { title: this.title, element },
      DeleteComponent,
      (result: DialogResponse) => {
        if (result && result.status === DialogResponseStatus.Success) {
          this.getAll();
          this.isLoadingResults = false;
        }
      },
      "40%"
    );
  }
}
