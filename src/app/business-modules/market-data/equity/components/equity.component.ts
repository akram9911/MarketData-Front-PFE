import { Component, OnInit, ViewChild } from "@angular/core";
import { CurveSearchCriteria } from "../../rates/models/search/curve-criteria.model";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { IntraDay } from "../../common/models/intraday.model";
import { EndOfDay } from "../../common/models/endofday.model";
import { ActivatedRoute } from "@angular/router";
import { EquityConfigurationService } from "../../configuration/services/equity/equity-configuration.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import {
  InternalEquityTypeMap,
  InternalEquityType,
} from "../../common/enums.enum";
import { Equity } from "../../configuration/models/equity/equity.model";
import { RateService } from "../../rates/services/rate.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { Title } from "@angular/platform-browser";
import { map, startWith, takeUntil } from "rxjs/operators";
import {
  ExportDialogComponent,
  FIELDSNAMELIST_SUFFIX,
} from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { RateExportService } from "../../rates/services/rate-export.service";
import { DetailsComponent } from "./dialogs/details/details.component";
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from "@angular/forms";
import { SNAP_TIME_VALUES } from "../../helpers/consts";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { CONSTS } from "src/environments/environment.consts";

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
  "TradeDate",
  "CreatedOn",
  "Operations",
];

@Component({
  selector: "app-equity",
  templateUrl: "./equity.component.html",
  styleUrls: ["./equity.component.scss"],
})
export class EquityComponent extends PswCRUDComponent {
  selectedEquity: number;
  rics: Equity[] = [];

  // search
  criteria: CurveSearchCriteria;

  snapTimeValues = SNAP_TIME_VALUES;
  snapInterval = false;

  searchForm: UntypedFormGroup;
  /*Ric Autocomplete */
  searchRicControl = new UntypedFormControl("");
  filteredRics;

  public chartOptions: Partial<ApexChartOptions>;

  constructor(
    private _route: ActivatedRoute,
    private _equitiesService: EquityConfigurationService,
    private _rateService: RateService,
    private _rateExportService: RateExportService,
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private titleService: Title,
    private fb: UntypedFormBuilder
  ) {
    super(dialog, _sss, titleService, snackBarNotification, _route);
    this.displayedColumns = this.columns = STOCK_INTRADAY_COLUMNS;
    this.criteria = new CurveSearchCriteria();
    this.expanded = true;
    this.graphExpanded = false;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this._route.params.subscribe((res) => {
      this.selectedEquity = +res.type;
      this.title =
        "Equities - " + InternalEquityTypeMap.get(this.selectedEquity);
      this.resetRics();
      this.initSearchForm();
      this.listData.data = [];
      this.isEmptyResults = false;
      this.fillLists();
      this.initChartOptions();
    });
  }

  initSearchForm(): void {
    this.searchForm = this.fb.group({
      ChainRic: [],
      InstrumentTemplate: ["IntraDay"],
      DssSnapTime: [],
      TradeDate: [],
      SnapTime: [],
      SnapDateStart: [],
      SnapDateEnd: [],
      TradeDateStart: [],
      TradeDateEnd: [],
    });
  }

  initChartOptions(): void {
    this.chartOptions = {
      chart: {
        height: 350,
        type: "candlestick",
      },
      title: {
        text: this.title,
      },
      series: [],
      xaxis: {
        type: "datetime",
        labels: {
          format: "MMM dd",
        },
      },
      yaxis: {
        tooltip: {
          enabled: true,
        },
      },
      plotOptions: {
        candlestick: {
          colors: {
            upward: "#32EA32",
            downward: "#FE3232",
          },
          wick: {
            useFillColor: true,
          },
        },
      },
      stroke: {
        curve: "smooth",
        width: [3, 1],
      },
    };
  }

  // Autocomplete filtering method
  private _filterRics(value: string): Equity[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      return this.rics.filter((x) =>
        x.Description.toLowerCase().includes(filterValue)
      );
    } else {
      this.searchForm.patchValue({
        ChainRic: value,
      });
    }
  }
  resetRics() {
    this.searchRicControl.patchValue("");
  }
  // display function for autocomplete label
  displayFn(e: Equity): string | undefined {
    return e.Description;
  }

  fillLists() {
    // depth issues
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
          this.filteredRics = this.searchRicControl.valueChanges.pipe(
            startWith(""),
            map((value) => this._filterRics(value))
          );
        },
        (err) => {
          this.isLoadingResults = false;
        }
      );
  }

  getCurves(event?: PageEvent) {
    super.applySearchCriteria(event);
    this.criteria = this.transformCriteria();
    this.criteria.pageNo = this.pageIndex();
    this.criteria.pageSize = this.pageSize;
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
          this.generateChartData();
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

  transformCriteria(): CurveSearchCriteria {
    const formValue = { ...this.searchForm.value };
    formValue.ChainRic = Array.isArray(this.searchRicControl.value.Ric)
      ? this.searchRicControl.value.Ric
      : [this.searchRicControl.value.Ric];
    return new CurveSearchCriteria(formValue);
  }

  generateChartData(): void {
    this.isLoadingResults = true;
    this.chartOptions.series = [];
    // [[Timestamp], [O, H, L, C]]
    this.criteria.pageSize = 9999;
    this._rateService
      .GetFixingsCurves(this.criteria)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        const chartData = res.body
          .filter((x) => x.OpenPrice != null)
          .map((x) => {
            return {
              x: new Date(
                this.criteria.InstrumentTemplate == "IntraDay"
                  ? x.DssSnapTime
                  : x.CreatedOn
              ),
              y: [
                x.OpenPrice,
                x.HighPrice,
                x.LowPrice,
                x.ClosePrice || x.MidPrice,
              ],
            };
          });

        this.chartOptions.series = [
          {
            name: this.searchRicControl.value.Description,
            data: chartData,
            type: "candlestick",
            color: "#648B1B",
          },
        ];
        this.isLoadingResults = false;
      });
  }

  Export() {
    this.criteria = this.transformCriteria();
    this.criteria.toggleCriteria(!this.snapInterval);
    const fieldsList =
      this.criteria.InstrumentTemplate == "IntraDay"
        ? [{Label : 'IntraDay', SubModel : "Equity" }]
        :  [{Label : 'EndOfDay', SubModel : "Equity" }]
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: `Export ${InternalEquityTypeMap.get(this.selectedEquity)}`,
        project : CONSTS.MARKET_PROJECT_NAME,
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
    super.Dialog(
      {
        element,
        instrumentTemplate: this.criteria.InstrumentTemplate,
      },
      DetailsComponent,
      (result) => {
        //
      },
      "60%",
      "70%"
    );
  }
}
