import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { BasicModel } from "../common/basic.model";
import { BasicService } from "../common/basic.service";
import {
  BasicFactoryService,
  BasicTypes,
  BasicTypesMap,
} from "./services/basic-factory.service";

@Component({
  selector: "app-basic",
  templateUrl: "./basic.component.html",
  styleUrls: ["./basic.component.scss"],
})
export class BasicComponent extends PswCRUDComponent {
  _basicService: BasicService;
  _basicType: BasicTypes;
  _basicTypesNames = BasicTypesMap;

  constructor(
    private _serviceFactory: BasicFactoryService,
    route: ActivatedRoute,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    private _excelService: ExcelService
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Common";
    this.displayedColumns = this.columns = [
      "KPLUSId",
      "ShortName",
      "Name",
      "Description",
    ];
  }

  ngOnInit() {
    // base ngOnInit
    super.ngOnInit();
    this.route.paramMap.subscribe((params) => {
      this._basicType = +params.get("type");
      this.title = this._basicTypesNames.get(this._basicType);
      this._basicService = this._serviceFactory.Get(this._basicType);
      if (this._basicService) {
        this.getAll();
      }
    });
  }

  getAll() {
    super.getAll();
    this.isLoadingResults = true;
    this._basicService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource<BasicModel>(res);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
  }
}
