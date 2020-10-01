import { Component, OnInit, ViewChild } from "@angular/core";
import { CurveSearchCriteria } from "../rates/models/search/curve-criteria.model";
import { SNAP_TIME_VALUES } from "../rates/rates.component";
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
import { HttpHeaders, HttpResponse } from '@angular/common/http';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';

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
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private titleService: Title
  ) {
    super(dialog, _sss, titleService, snackBarNotification);
    this.displayedColumns = STOCK_INTRADAY_COLUMNS;
    this.criteria = new CurveSearchCriteria();
    this.expanded = true;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this._route.params.subscribe((res) => {
      this.selectedEquity = +res.type;
      this.title =
        "Equities - " + InternalEquityTypeMap.get(this.selectedEquity);
      this.listData = new MatTableDataSource([]);
      this.fillLists();
    });
  }

  initSearchCriteria() {
    //Default values
    this.criteria.InstrumentTemplate = "IntraDay";
    this.criteria.ChainRic = this.rics[0].Ric;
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
          this.updateLength(response.headers);
          this.isLoadingResults = false;
        },
        (err) => {
          this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }


  updateLength(headers: HttpHeaders) {
    if (headers.has("X-Total-Count-Found")) {
      this.length = Number(headers.get("X-Total-Count-Found"));
    } else {
      return 100;
    }
  }

  /**
   * Update the pagination current index
   */
  pageIndex(): number {
    if (this.paginator.pageIndex != null) {
      return this.paginator.pageIndex + 1;
    }
    return 1;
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
      width: "40%",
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
