import { Component, OnInit } from "@angular/core";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { CategoryService } from "./services/category.service";
import { MatDialog, MatSnackBar, MatTableDataSource } from "@angular/material";
import { SidebarStateService } from "src/app/services/singelton/sidebar-state.service";
import { Title } from "@angular/platform-browser";
import { Category } from "./models/category.model";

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
  }

  getAll() {
    this._categoryService.GetAll().subscribe((res) => {
      this.isEmptyResults = false;
      this.listData = new MatTableDataSource<Category>(res);
      this.listData.sort = this.sort;
      this.isLoadingResults = false;
    },err => {
      this.listData = new MatTableDataSource([]);
      this.isEmptyResults = true;
      this.isLoadingResults = false;
    });
  }
}
