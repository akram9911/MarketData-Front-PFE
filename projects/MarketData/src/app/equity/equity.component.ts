import { Component, OnInit, ViewChild } from "@angular/core";
import { CurveSearchCriteria } from "../rates/models/search/curve-criteria.model";
import { SNAP_TIME_VALUES } from "../rates/rates.component";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog
} from "@angular/material";
import { IntraDay } from "../common/models/intraday.model";
import { EndOfDay } from "../common/models/endofday.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { ExportType } from "cdk-table-exporter";
import { ActivatedRoute } from "@angular/router";
import { EquityConfigurationService } from "../configuration/services/equity/equity-configuration.service";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import {
  InternalEquityTypeMap,
  InternalEquityType
} from "../common/enums.enum";
import { Equity } from "../configuration/models/equity/equity.model";
import { RateService } from "../rates/services/rate.service";
import { DetailsComponent } from '../rates/dialogs/details/details.component';

export const STOCK_INTRADAY_COLUMNS = [
  "Ric",
  "MidPrice",
  "Volume",
  "TradeDate",
  "DssSnapTime",
  "Operations"
];
export const STOCK_ENDOFDAY_COLUMNS = [
  "Ric",
  "ClosePrice",
  "Volume",
  "TradeDate",
  "CreatedOn",
  "Operations"
];
export const INDEX_INTRADAY_COLUMNS = [
  "Ric",
  "OpenPrice",
  "HighPrice",
  "LowPrice",
  "TradeDate",
  "DssSnapTime",
  "Operations"
];
export const INDEX_ENDOFDAY_COLUMNS = [
  "Ric",
  "ClosePrice",
  "Volume",
  "TradeDate",
  "CreatedOn",
  "Operations"
];

@Component({
  selector: "app-equity",
  templateUrl: "./equity.component.html",
  styleUrls: ["./equity.component.scss"]
})
export class EquityComponent implements OnInit {
  selectedEquity: number;
  rics: Equity[] = [];

  //search
  criteria: CurveSearchCriteria;

  snapTimeValues = SNAP_TIME_VALUES;
  snapInterval = false;

  title = "";
  /**
   * Mat Table DataSource
   */
  listData: MatTableDataSource<IntraDay | EndOfDay>;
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
  displayedColumns: string[] = STOCK_INTRADAY_COLUMNS;

  expanded = true;

  /**
   * Paginator view child
   */
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  /**
   * Sort view child
   */
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  /**
   * Exporter Enum --PROD ISSUE
   */
  exportTypes = ExportType;

  constructor(
    private _route: ActivatedRoute,
    private _equitiesService: EquityConfigurationService,
    private _rateService: RateService,
    private _sss: SidebarStateService,
    private dialog : MatDialog
  ) {}

  ngOnInit() {
    this.criteria = new CurveSearchCriteria();
    this._sss.setIsNavDisabled(false);
    this._route.params.subscribe(res => {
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
    this.criteria.ChainRic = this.rics[0].Ric
  }

  fillLists() {
    //depth issues
    this._equitiesService.GetAll().subscribe(res => {
      this.rics = res.filter(
        x => x.Type == InternalEquityTypeMap.get(this.selectedEquity)
      );
      this.initSearchCriteria();
    });
  }

  getCurves(event?: PageEvent) {
    this.displayedColumns =
      this.selectedEquity == InternalEquityType.Stock
        ? this.criteria.InstrumentTemplate == "IntraDay"
          ? STOCK_INTRADAY_COLUMNS
          : STOCK_ENDOFDAY_COLUMNS
        : this.criteria.InstrumentTemplate == "IntraDay"
        ? INDEX_INTRADAY_COLUMNS
        : INDEX_ENDOFDAY_COLUMNS;
    this._rateService.GetFixingsCurves(this.criteria).subscribe(
      response => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(
          response.sort((i1, i2) => (i1.ID > i2.ID ? 1 : -1))
        );
        this.isLoadingResults = false;
      },
      err => {
        this.listData = new MatTableDataSource([]);
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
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
        moroccanCurve: false
      },
      width: "40%",
      height : "70%"
    });

    dialogRef.afterClosed().subscribe(result => {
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
