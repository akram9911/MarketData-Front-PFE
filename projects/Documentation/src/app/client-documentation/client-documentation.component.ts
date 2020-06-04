import { Component, OnInit } from "@angular/core";
import {
  MatDialog,
  MatSnackBar,
  MatTreeFlattener,
  MatTreeFlatDataSource,
} from "@angular/material";
import { AddComponent, DocumentNode } from "./dialogs/add/add.component";
import { SidebarStateService } from "src/app/services/singelton/sidebar-state.service";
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
import { DetailsComponent } from './dialogs/details/details.component';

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
  isLoadingResults: boolean = false;
  /**
   * Empty data boolean flag
   */
  isEmptyResults: boolean = false;
  /**
   * Displayed columns in the MAT Table
   */

  expanded = true;

  categories: Category[] = [];
  documentsTree: GroupedDocument;

  selectedCategory : boolean = false;

  constructor(
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private categoryService: CategoryService,
    private documentService: DocumentService
  ) {
    super(dialog, _sss, _title, snackbarService);
    this.title = "Documentation";
  }

  ngOnInit() {
    //base ngOnInit
    super.ngOnInit();
    this.fillLists();
    this.IsPagedComponent = false;
  }

  fillLists(): void {
    this.categoryService.GetAll().subscribe(
      (res) => {
        this.categories = res;
      },
      (err) => {
        console.log("Error loading categories !");
      }
    );
  }

  //Document Tree settings
  private _transformer = (node: GroupedDocument, level: number) => {
    return {
      expandable: !!node.children && node.children.length > 0,
      name: node.title,
      level,
      id: node.id,
    };
  };
  treeControl = new FlatTreeControl<DocumentNode>(
    (node) => node.level,
    (node) => node.expandable
  );
  treeFlattener = new MatTreeFlattener(
    this._transformer,
    (node) => node.level,
    (node) => node.expandable,
    (node) => node.children
  );
  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);
  hasChild = (_: number, node: DocumentNode) => node.expandable;

  fillDocumentTree(categoryId: number): void {
    this.documentService
      .Search(new DocumentDto({ CategoryId: categoryId }))
      .subscribe(
        (res) => {
          this.selectedCategory = true
          this.documentsTree = this.documentService.GetTree(res);
          this.dataSource.data = [this.documentsTree];
        },
        (err) => {
          this.selectedCategory = false;
          console.log(err);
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
      },
      "80%"
    );
  }

  Details(element : any) : void{
    super.Dialog(
      { title: this.title,
      element : element },
      DetailsComponent,
      (result: DialogResponse) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getAll();
        }
      },
      "90%"
    );
  }
}
