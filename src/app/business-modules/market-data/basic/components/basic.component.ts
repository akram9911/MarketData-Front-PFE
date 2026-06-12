import { Component, OnInit } from "@angular/core";
import { MatDialog as MatDialog } from "@angular/material/dialog";
import { MatSnackBar as MatSnackBar } from "@angular/material/snack-bar";
import { MatTableDataSource as MatTableDataSource } from "@angular/material/table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { BasicModel } from "../../common/basic.model";
import {
  BasicFactoryService,
  BasicTypes,
  BasicTypesMap,
} from "../services/basic-factory.service";
import { BasicService } from "../services/basic.service";

@Component({
  selector: "app-basic",
  templateUrl: "./basic.component.html",
  styleUrls: ["./basic.component.scss"],
})
export class BasicComponent extends PswCRUDComponent implements OnInit {
  _basicService!: BasicService;
  _basicType!: BasicTypes;
  _basicTypesNames = BasicTypesMap;

  isCommonPage = false;
  pageSubtitle = "";
  searchPlaceholder = "Search...";
  totalRecords = 0;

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
    this.displayedColumns = this.columns = ["ID", "ShortName"];
  }

  ngOnInit() {
    super.ngOnInit();

    this.route.paramMap.subscribe((params) => {
      const typeParam = params.get("type");

      if (!typeParam) {
        this.isEmptyResults = true;
        this.isLoadingResults = false;
        return;
      }

      this._basicType = +typeParam;
      this.title = this._basicTypesNames.get(this._basicType) ?? "Common";

      const service = this._serviceFactory.Get(this._basicType);

      if (!service) {
        this.isEmptyResults = true;
        this.isLoadingResults = false;
        return;
      }

      this._basicService = service;
      this.setupPageUi();
      this.getAll();
    });
  }

  private setupPageUi(): void {
    const commonTypes = [
      BasicTypes.Issuer,
      BasicTypes.Country,
      BasicTypes.Currency,
      BasicTypes.IndexDescription,
      BasicTypes.TenorDescription,
    ];

    this.isCommonPage = commonTypes.includes(this._basicType);
    this.pageSubtitle = "Manage common reference data used across market modules.";
    this.searchPlaceholder = `Search ${this.title || "records"}...`;

    switch (this._basicType) {
      case BasicTypes.Issuer:
        this.pageSubtitle = "Manage issuer reference data across market modules.";
        break;
      case BasicTypes.Country:
        this.pageSubtitle = "Manage country reference data and related configuration.";
        break;
      case BasicTypes.Currency:
        this.pageSubtitle = "Manage currency reference data used across the platform.";
        break;
      case BasicTypes.IndexDescription:
        this.pageSubtitle = "Manage index descriptions and shared reference labels.";
        break;
      case BasicTypes.TenorDescription:
        this.pageSubtitle = "Manage tenor descriptions used in pricing and configuration.";
        break;
    }
  }

  getAll() {
    super.getAll();
    this.isLoadingResults = true;

    this._basicService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = !res || res.length === 0;
          this.totalRecords = res ? res.length : 0;
          this.listData = new MatTableDataSource<BasicModel>(res || []);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
        },
        () => {
          this.listData = new MatTableDataSource<BasicModel>([]);
          this.totalRecords = 0;
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
  }

  applyFilter(value: string) {
    if (!this.listData) {
      return;
    }
    this.listData.filter = (value || "").trim().toLowerCase();
  }

  refresh(): void {
    this.getAll();
  }

  export(): void {
    if (!this.listData || !this.listData.data || this.listData.data.length === 0) {
      this.snackbarService.open("No data to export", "OK", {
        duration: 2500,
      });
      return;
    }

    // active quand la méthode existe dans ExcelService
    // this._excelService.exportAsExcelFile(this.listData.data, this.title);

    this.snackbarService.open("Export service is not enabled yet", "OK", {
      duration: 2500,
    });
  }
}