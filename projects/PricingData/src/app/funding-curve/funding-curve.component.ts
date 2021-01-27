import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { FundingCurveMADService } from "./services/fundingcurve-mad.service";
import { FundingCurveEURService } from "./services/fundingcurve-eur.service";
import { FundingCurveUSDService } from "./services/fundingcurve-usd.service";
import { FundingCurveGBPService } from "./services/fundingcurve-gbp.service";
import { FundingCurveAEDService } from "./services/fundingcurve-aed.service";
import { FundingCurveJPYService } from "./services/fundingcurve-jpy.service";
import { PageEvent, MatDialog, MatSnackBar } from "@angular/material";
import { HttpResponse } from "@angular/common/http";
import { DetailsComponent } from "./dialogs/details/details.component";
import { AuditComponent } from "./dialogs/audit/audit.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { DeleteComponent } from "./dialogs/delete/delete.component";
import { AddComponent } from "./dialogs/add/add.component";
import { Title } from "@angular/platform-browser";
import { registerLocaleData } from "@angular/common";
import * as _ from "lodash";
import * as Titles from "../../../../../src/app/core/common/strings";
import Localfr from "@angular/common/locales/fr";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { FundingCurveSearchCriteria } from "./models/search/fundingcurve-search-criteria.model";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { FUNDINGCURVE_FIELDNAMES } from "../common/fieldnames";
import { CurveService } from "./services/curve.service";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { Currency, CurrencyMap } from "../common/enums/currency.enum";
registerLocaleData(Localfr, "fr");

/**
 * Pricinpal Component for funding Curve
 */
@Component({
  selector: "app-funding-curve",
  templateUrl: "./funding-curve.component.html",
  styleUrls: ["./funding-curve.component.scss"],
})
export class FundingCurveComponent extends BasicCRUDComponent {
  currency: Currency = Currency.EUR;
  currencies = Currency;
  currenciesMap = CurrencyMap;
  _fundingCurveService;

  data: any[] = [];

  searchCriteria: FundingCurveSearchCriteria;

  // NGX Graph options
  gradient = true;
  xAxis = true;
  yAxis = true;
  grdient = true;
  timeline = true;
  colorScheme = {
    domain: ["#106d60"],
  };
  xAxisTicks = [];
  series: any[] = [];
  SelectedSeries = "Rate";
  rateData = [];
  discountFactorData = [];
  SeriesDisabled = false;
  rateChecked = true;

  xtickformat = GraphHelpers.xTickDateFormat;

  advancedSearch: boolean = false;

  constructor(
     route: ActivatedRoute,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _fcservicemad: FundingCurveMADService,
    private _fcserviceeur: FundingCurveEURService,
    private _fcserviceusd: FundingCurveUSDService,
    private _fcservicegbp: FundingCurveGBPService,
    private _fcserviceaed: FundingCurveAEDService,
    private _fcservicejpy: FundingCurveJPYService,
    private _curveService: CurveService,
    private _sss: SidebarStateService,
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.fundingCurveTitle;
    this.displayedColumns = this.columns = [
      "MaturityDate",
      "Rate",
      "DiscountFactor",
      "TradeDate",
      "CreatedOn",
      "Operations",
    ];
    this.searchCriteria = new FundingCurveSearchCriteria();
    this.expanded = true;
    this.SEARCH_CONTRAINT = () => {
      if (this.advancedSearch) {
        return (
          this.searchCriteria.tradeDateEnd != null ||
          this.searchCriteria.tradeDateStart != null
        );
      } else {
        return this.searchCriteria.tradeDateStart != null;
      }
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.getFundingService();
    this.getPagedList(null);
  }

  getFundingService() {
    this.displayedColumns = this.columns = [
      "MaturityDate",
      "Rate",
      "DiscountFactor",
      "TradeDate",
      "CreatedOn",
      "Operations",
    ];
    this.SeriesDisabled = false;

    switch (this.currency) {
      case Currency.MAD:
        this._fundingCurveService = this._fcservicemad;
        this.displayedColumns = this.columns = [
          "MaturityDate",
          "Rate",
          "TradeDate",
          "CreatedOn",
          "Operations",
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
        this.listData.data = [];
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
      this.pagination(this.pageEvent);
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
        (response) => {
          this.isEmptyResults = false;

          this.listData.data = response.body;
          this.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._fundingCurveService);
          this.generateGraphData();
          this.ToggleSeries(false);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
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
          series: this.rateData,
        },
      ];
      return;
    }
    if (this.SelectedSeries == "Rate") {
      this.series = [
        {
          name: this.SelectedSeries,
          series: this.rateData,
        },
      ];
    } else {
      this.series = [
        {
          name: this.SelectedSeries,
          series: this.discountFactorData,
        },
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
    this.data.forEach((element) => {
      this.rateData.push({
        //name : formatDate(element.MaturityDate,'short','fr'),
        name: Date.parse(element.MaturityDate),
        value: element.Rate,
        data: element,
      });
      this.discountFactorData.push({
        //name : formatDate(element.MaturityDate,'short','fr'),
        name: Date.parse(element.MaturityDate),
        value: element.DiscountFactor,
        data: element,
      });
    });
  }

  onSelect(ev) {
    this.Details(ev.data);
  }

  updateDates(ev) {
    this.searchCriteria.tradeDateStart = this.searchCriteria.tradeDateEnd =
      ev.value;
  }

  applySearchCriteria(event?: PageEvent, firstCallIndex = null) {
    if(this.searchCriteria.tradeDateStart != null){
      super.applySearchCriteria(event, firstCallIndex);
      this.searchCriteria.pageNo = this.pageIndex();
      this.searchCriteria.pageSize = this.pageSize;
      this.searchCriteria.tradeDateEnd =
        this.searchCriteria.tradeDateEnd || this.searchCriteria.tradeDateStart;
      this._fundingCurveService.Search(this.searchCriteria).subscribe(
        (response: HttpResponse<any[]>) => {
          this.listData.data = response.body;
          this.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.isEmptyResults = false;
          this.updateLength(response.headers, this._fundingCurveService);

          this.generateGraphData();
          this.ToggleSeries(false);
        },
        (err) => {
          this.isLoadingResults = false;
          this.listData.data = [];
          this.isEmptyResults = true;
        }
      );
      return event;
    }
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export FundingCurve",
        FieldGroups: [
          {
            Label: "Funding Curve",
            GroupName: "Fields",
            SubGroups: this.groupLabels("FundingCurveUSD"),
          },
        ],
      },
      width: "60%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        let model = this.transformFieldsResult(result[0].Fields);
        this._curveService
          .Download(model, "FundingCurve.xlsx")
          .subscribe((res) => {
            this.downloadLoading = false;
          });
      }
    });
  }

  transformFieldsResult(fields) {
    console.log(this.searchCriteria)
    return {
      CurrencyIdList: [this.currency],
      tradeDateStart: SHORTDATE(this.searchCriteria.tradeDateStart),
      tradeDateEnd: SHORTDATE(this.searchCriteria.tradeDateEnd),
      FundingCurveEURFieldsNameList: fields,
      FundingCurveMADFieldsNameList: fields,
      FundingCurveUSDFieldsNameList: fields,
      FundingCurveGBPFieldsNameList: fields,
      FundingCurveJPYFieldsNameList: fields,
      FundingCurveAEDFieldsNameList: fields,
    };
  }

  //CRUD Dialog injections
  Details(element: any) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: {
        element: element,
        currency: this.currency,
        columns: this.displayedColumns,
      },
      width: "40%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }

  Audit(element: any) {
    const dialogRef = this.dialog.open(AuditComponent, {
      data: {
        element: element,
        currency: this.currency,
      },
      width: "80%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Funding Curve restored");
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
          Rate: element.Rate,
        },
        currency: this.currency,
        columns: this.displayedColumns,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Funding Curve edited");
      }
    });
  }

  Delete(element: any) {
    const dialogRef = this.dialog.open(DeleteComponent, {
      data: {
        element: element,
        currency: this.currency,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Funding Curve deleted");
      }
    });
  }

  Add() {
    const dialogRef = this.dialog.open(AddComponent, {
      data: {
        currency: this.currency,
        columns: this.displayedColumns,
      },
      autoFocus: false,
      width: "40%",
    });
    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
        this.ShowNotification("Funding Curve added");
      } else if (result == 0) {
      }
    });
  }
}
