import { Component, OnInit, ViewChild, HostListener } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { FundingCurveMADService } from "./services/fundingcurve-mad.service";
import { FundingCurveEURService } from "./services/fundingcurve-eur.service";
import { FundingCurveUSDService } from "./services/fundingcurve-usd.service";
import { FundingCurveGBPService } from "./services/fundingcurve-gbp.service";
import { FundingCurveAEDService } from "./services/fundingcurve-aed.service";
import { FundingCurveJPYService } from "./services/fundingcurve-jpy.service";
import { HttpHeaders } from "@angular/common/http";
import { DetailsComponent } from "./dialogs/details/details.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { filter } from "rxjs/operators";
import { Title } from "@angular/platform-browser";
import { formatDate, registerLocaleData } from "@angular/common";
import * as _ from "lodash";

import Localfr from "@angular/common/locales/fr";
import { Currency, CurrencyMap } from "src/app/core/models/enums/currency.enum";
import { element } from "protractor";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import { ExportType } from "mat-table-exporter";
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { FundingCurveSearchCriteria } from "./models/search/fundingcurve-search-criteria.model";
import { MatDialog } from '@angular/material/dialog';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
registerLocaleData(Localfr, "fr");

/**
 * Pricinpal Component for funding Curve
 */
@Component({
  selector: "app-funding-curve",
  templateUrl: "./funding-curve.component.html",
  styleUrls: ["./funding-curve.component.scss"]
})
export class FundingCurveComponent implements OnInit {
  exportTypes = ExportType;
  currency: Currency = Currency.EUR;
  currencies = Currency;
  currenciesMap = CurrencyMap;
  _fundingCurveService;
  isLoadingResults: boolean = false;
  isEmptyResults: boolean = false;
  displayedColumns: string[] = [
    "MaturityDate",
    "Rate",
    "DiscountFactor",
    "TradeDate",
    "CreatedOn",
    "Operations"
  ];
  listData: MatTableDataSource<any>;
  data: any[] = [];

  searchCriteria: FundingCurveSearchCriteria;

  //Pagination and Sort Vars
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  // MatPaginator
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;
  expanded: boolean = true;
  GExpanded: boolean = false;

  // NGX Graph options
  gradient = true;
  xAxis = true;
  yAxis = true;
  grdient = true;
  timeline = true;
  view: any[] = [1300, 300];
  colorScheme = {
    domain: ["#106d60"]
  };
  xAxisTicks = [];
  series: any[] = [];
  SelectedSeries = "Rate";
  rateData = [];
  discountFactorData = [];
  SeriesDisabled = false;
  rateChecked = true;

  xtickformat = GraphHelpers.xTickDateFormat;

  constructor(
    private route: ActivatedRoute,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _fcservicemad: FundingCurveMADService,
    private _fcserviceeur: FundingCurveEURService,
    private _fcserviceusd: FundingCurveUSDService,
    private _fcservicegbp: FundingCurveGBPService,
    private _fcserviceaed: FundingCurveAEDService,
    private _fcservicejpy: FundingCurveJPYService,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this.searchCriteria = new FundingCurveSearchCriteria();
    this._sss.setIsNavDisabled(false);
    this.titleService.setTitle("CDG Capital - Pricing Data");
    this.getFundingService();
    this.getPagedList(null);
  }

  getFundingService() {
    this.displayedColumns = [
      "MaturityDate",
      "Rate",
      "DiscountFactor",
      "TradeDate",
      "CreatedOn",
      "Operations"
    ];
    this.SeriesDisabled = false;

    switch (this.currency) {
      case Currency.MAD:
        this._fundingCurveService = this._fcservicemad;
        this.displayedColumns = [
          "MaturityDate",
          "Rate",
          "TradeDate",
          "CreatedOn",
          "Operations"
        ];
        this.SeriesDisabled = true;
        break;
      case Currency.EUR:
        this._fundingCurveService = this._fcserviceeur;
        break;
      case Currency.USD:
        this._fundingCurveService = this._fcserviceusd;
        break;
      case Currency.GBP:
        this._fundingCurveService = this._fcservicegbp;
        break;
      case Currency.JPY:
        this._fundingCurveService = this._fcservicejpy;
        break;
      case Currency.AED:
        this._fundingCurveService = this._fcserviceaed;
        break;
      default:
        console.log("Default Action");
        this._fundingCurveService = null;
        this.listData = new MatTableDataSource([]);
        this.data = [];
        this.generateGraphData();
        this.series = [];
        this.isEmptyResults = true;
        break;
    }
  }

  changeCurrencySelection() {
    this.getFundingService();
    if (this._fundingCurveService != null) {
      this.getPagedList(null);
    } else {
      this.isLoadingResults = false;
      this.isEmptyResults = true;
    }
  }

  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) this.pageSize = event.pageSize;
    this._fundingCurveService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        response => {
          this.isEmptyResults = false;

          this.listData = new MatTableDataSource(response.body);
          this.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength();
          this.generateGraphData();
          this.ToggleSeries(false);
        },
        err => {
          this.listData = new MatTableDataSource([]);
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  private updateLength() {
    this.searchCriteria.pageNo = null;
    this.searchCriteria.pageSize = null;
    this._fundingCurveService.Search(this.searchCriteria).subscribe(data => {
      this.length = data.length;
    });
  }

  private pageIndex(): number {
    if (this.paginator.pageIndex != null) return this.paginator.pageIndex + 1;
    return 1;
  }

  //Toggle functions
  ToggleFilterExpansion() {
    this.expanded = !this.expanded;
  }
  ToggleGraph() {
    this.GExpanded = !this.GExpanded;
  }
  ToggleSeries(toggle: boolean = true) {
    if (toggle) {
      this.SelectedSeries =
        this.SelectedSeries == "Rate" ? "DiscountFactor" : "Rate";
    }
    if (this.currency == Currency.MAD) {
      this.SelectedSeries = "Rate";
      this.series = [
        {
          name: this.SelectedSeries,
          series: this.rateData
        }
      ];
      return;
    }
    if (this.SelectedSeries == "Rate") {
      this.series = [
        {
          name: this.SelectedSeries,
          series: this.rateData
        }
      ];
    } else {
      this.series = [
        {
          name: this.SelectedSeries,
          series: this.discountFactorData
        }
      ];
    }
  }

  //Graph population
  generateGraphData() {
    this.rateData = [];
    this.discountFactorData = [];
    this.xAxisTicks = GraphHelpers.generateXAxisTicks(
      this.data,
      10,
      "MaturityDate"
    );
    this.data.forEach(element => {
      this.rateData.push({
        //name : formatDate(element.MaturityDate,'short','fr'),
        name: Date.parse(element.MaturityDate),
        value: element.Rate,
        data: element
      });
      this.discountFactorData.push({
        //name : formatDate(element.MaturityDate,'short','fr'),
        name: Date.parse(element.MaturityDate),
        value: element.DiscountFactor,
        data: element
      });
    });
  }

  onSelect(ev) {
    this.Details(ev.data);
  }

  Search(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) this.pageSize = event.pageSize;
    this.searchCriteria.pageNo = this.pageIndex();
    this.searchCriteria.pageSize = this.pageSize;
    this._fundingCurveService.Search(this.searchCriteria).subscribe(
      result => {
        this.listData = new MatTableDataSource(result);
        this.data = result;
        this.listData.sort = this.sort;
        this.pageSize = result.length;
        this.updateLength();
        this.isLoadingResults = false;
        this.isEmptyResults = false;
        this.generateGraphData();
        this.ToggleSeries(false);
      },
      err => {
        this.isLoadingResults = false;
        this.listData = new MatTableDataSource([]);
        this.isEmptyResults = true;
      }
    );
    return event
  }

  @HostListener("window:resize", ["$event"])
  onResize(event) {
    if (event.target.innerWidth < 768) {
      switch (this.currency) {
        case Currency.MAD:
          this.displayedColumns = ["MaturityDate", "Rate", "Operations"];
          break;
        default:
          this.displayedColumns = [
            "MaturityDate",
            "Rate",
            "DiscountFactor",
            "Operations"
          ];
          break;
      }
    } else {
      switch (this.currency) {
        case Currency.MAD:
          this.displayedColumns = [
            "MaturityDate",
            "Rate",
            "TradeDate",
            "CreatedOn",
            "Operations"
          ];
          break;
        default:
          this.displayedColumns = [
            "MaturityDate",
            "Rate",
            "DiscountFactor",
            "TradeDate",
            "CreatedOn",
            "Operations"
          ];
          break;
      }
    }
  }

  //CRUD Dialog injections
  Details(element: any) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        currency: this.currency,
        columns: this.displayedColumns
      },
      width: "40%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.Search(null);
      }
    });
  }

  Audit(element: any) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element,
        currency: this.currency
      },
      width: "80%"
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.Search(null);
        this.showNotification("Funding Curve restored");
      }
    });
  }

  Edit(element: any) {
    const dialogRef = this.dialog.open(EditComponent, {
      data: {
        element: {
          ID: element.ID,
          DiscountFactor: element.DiscountFactor,
          TradeDate: element.TradeDate,
          MaturityDate: element.MaturityDate,
          Rate: element.Rate
        },
        currency: this.currency,
        columns: this.displayedColumns
      },
      autoFocus: false,
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.Search(null);
        this.showNotification("Funding Curve edited");
      }
    });
  }

  Delete(element: any) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element,
        currency: this.currency
      },
      autoFocus: false,
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.Search(null);
        this.showNotification("Funding Curve deleted");
      }
    });
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {
        currency: this.currency,
        columns: this.displayedColumns
      },
      autoFocus: false,
      width: "40%"
    });
    dialogRef.afterClosed().subscribe(result => {
      if (result === 1) {
        this.Search(null);
        this.showNotification("Funding Curve added");
      } else if (result == 0) {
        this.showNotification("An error occured !");
      }
    });
  }

  //Toast
  showNotification(message) {
    this.snackBarNotification.open(message, "Ok", {
      duration: 3000
    });
  }
}
