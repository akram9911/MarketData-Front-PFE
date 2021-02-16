import { Component, OnInit, ViewChild } from "@angular/core";
import { CurveSearchCriteria } from "../rates/models/search/curve-criteria.model";
import { SNAP_TIME_VALUES } from "../rates/rates.component";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { IntraDay } from "../common/models/intraday.model";
import { EndOfDay } from "../common/models/endofday.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { ExportType } from "cdk-table-exporter";
import { ActivatedRoute } from "@angular/router";
import { EquityConfigurationService } from "../configuration/services/equity/equity-configuration.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  InternalEquityTypeMap,
  InternalEquityType,
} from "../common/enums.enum";
import { Equity } from "../configuration/models/equity/equity.model";
import { RateService } from "../rates/services/rate.service";
import { DetailsComponent } from "../rates/dialogs/details/details.component";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { Title } from "@angular/platform-browser";
import { takeUntil } from "rxjs/operators";
import { HttpHeaders, HttpResponse } from "@angular/common/http";
import { ENDOFDAY_FIELDNAMES, INTRADAY_FIELDNAMES } from "../common/fieldnames";
import {
  ExportDialogComponent,
  FIELDSNAMELIST_SUFFIX,
} from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { RateExportService } from "../rates/services/rate-export.service";

export const STOCK_INTRADAY_COLUMNS = [
  "Ric",
  "MidPrice",
  "Volume",
  "TradeDate",
  "DssSnapTime",
  "Operations",
];
export const STOCK_ENDOFDAY_COLUMNS = [
  "Ric",
  "ClosePrice",
  "Volume",
  "TradeDate",
  "CreatedOn",
  "Operations",
];
export const INDEX_INTRADAY_COLUMNS = [
  "Ric",
  "OpenPrice",
  "HighPrice",
  "LowPrice",
  "TradeDate",
  "DssSnapTime",
  "Operations",
];
export const INDEX_ENDOFDAY_COLUMNS = [
  "Ric",
  "ClosePrice",
  "Volume",
  "TradeDate",
  "CreatedOn",
  "Operations",
];

@Component({
  selector: "app-equity",
  templateUrl: "./equity.component.html",
  styleUrls: ["./equity.component.scss"],
})
export class EquityComponent extends BasicCRUDComponent {
  selectedEquity: number;
  rics: Equity[] = [];

  //search
  criteria: CurveSearchCriteria;

  snapTimeValues = SNAP_TIME_VALUES;
  snapInterval = false;

  constructor(
    private _route: ActivatedRoute,
    private _equitiesService: EquityConfigurationService,
    private _rateService: RateService,
    private _rateExportService: RateExportService,
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private titleService: Title
  ) {
    super(dialog, _sss, titleService, snackBarNotification, _route);
    this.displayedColumns = this.columns = STOCK_INTRADAY_COLUMNS;
    this.criteria = new CurveSearchCriteria();
    this.expanded = true;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this._route.params.subscribe((res) => {
      this.selectedEquity = +res.type;
      this.title =
        "Equities - " + InternalEquityTypeMap.get(this.selectedEquity);
      this.listData.data = [];
      this.fillLists();
    });
  }

  initSearchCriteria() {
    //Default values
    this.criteria.InstrumentTemplate = "IntraDay";
    this.criteria.ChainRic = [this.rics[0].Ric];
  }

  fillLists() {
    //depth issues
    this._equitiesService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.isLoadingResults = false;
          this.rics = res.filter(
            (x) => x.Type == InternalEquityTypeMap.get(this.selectedEquity)
          );
          this.initSearchCriteria();
        },
        (err) => {
          this.isLoadingResults = false;
        }
      );
  }

  getCurves(event?: PageEvent) {
    this.isLoadingResults = true;
    this.criteria.pageNo = this.pageIndex();
    if (event != null) {
      this.criteria.pageSize = event.pageSize;
    } else {
      this.criteria.pageSize = DEFAULT_PAGE_SIZE;
    }
    this.criteria.toggleCriteria(!this.snapInterval);
    this.displayedColumns =
      this.selectedEquity === InternalEquityType.Stock
        ? this.criteria.InstrumentTemplate === "IntraDay"
          ? STOCK_INTRADAY_COLUMNS
          : STOCK_ENDOFDAY_COLUMNS
        : this.criteria.InstrumentTemplate === "IntraDay"
        ? INDEX_INTRADAY_COLUMNS
        : INDEX_ENDOFDAY_COLUMNS;
    this._rateService
      .GetFixingsCurves(this.criteria)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(
            response.body.sort((i1, i2) => (i1.ID > i2.ID ? 1 : -1))
          );
          this.updateLength(response.headers, this._rateService);
          this.isLoadingResults = false;
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  Export() {
    this.downloadLoading = true;
    this.criteria.toggleCriteria(!this.snapInterval);
    const fieldsList =
      this.criteria.InstrumentTemplate == "IntraDay"
        ? this.groupLabels("IntraDay","Equity")
        : this.groupLabels("EndOfDay","Equity");
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: `Export ${InternalEquityTypeMap.get(this.selectedEquity)}`,
        FieldGroups: [
          {
            Label: InternalEquityTypeMap.get(this.selectedEquity),
            GroupName: FIELDSNAMELIST_SUFFIX,
            SubGroups: fieldsList,
          },
        ],
      },
      width: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        this._rateExportService
          .GetFixingsCurvesExport(
            this.criteria,
            InternalEquityTypeMap.get(this.selectedEquity) + ".xlsx",
            result[0][FIELDSNAMELIST_SUFFIX]
          )
          .subscribe(
            (response) => {
              this.downloadLoading = false;
            },
            (err) => {
              this.snackBarNotification.open(err.Message);
            }
          );
        this.downloadLoading = false;
      }
    });
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: IntraDay | EndOfDay) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        instrumentTemplate: this.criteria.InstrumentTemplate,
        moroccanCurve: false,
      },
      width: "60%",
      height: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getCurves();
      }
    });
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: Equity) {}

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: Equity) {}

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: Equity) {}

  /**
   * Add Dialog
   */
  Add() {}
}
