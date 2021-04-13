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
import { EditComponent } from "./dialogs/edit/edit.component";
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
import { FundingCurveAuditServiceFactory } from "./services/audit/funding-curve-audit-factory";
import { FundingCurveServiceFactory } from "./services/funding-curve-factory";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { AuditLabelService } from "src/app/core/resolvers/audit-resolver.resolver";
import { ChartOptions } from "src/app/apex/example/example.component";
import * as moment from "moment";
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
  _fundingCurveAuditService;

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

  public chartOptions: Partial<ChartOptions>;

  constructor(
    route: ActivatedRoute,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _curveService: CurveService,
    private factory: FundingCurveServiceFactory,
    private auditFactory: FundingCurveAuditServiceFactory,
    private auditLabelService: AuditLabelService,
    private _sss: SidebarStateService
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
    this.getAuditLabels();
    this.getPagedList(null);
    this.initChartOptions();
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
    this._fundingCurveService = this.factory.Get(this.currency);
    this._fundingCurveAuditService = this.auditFactory.Get(this.currency);
    if (this.currency == Currency.MAD)
      this.displayedColumns = this.columns = [
        "MaturityDate",
        "Rate",
        "TradeDate",
        "CreatedOn",
        "Operations",
      ];
  }

  initChartOptions(): void {
    this.chartOptions = {
      title : {
        text : 'Funding Curve Analysis'
      },
      chart: {
        height: 250,
        type: "line",
        toolbar: {
          show: true,
        },
        redrawOnWindowResize: true,
        redrawOnParentResize: true,

      },
      series: [],
      xaxis: {
        type: "datetime",
        labels: {
          format: "MMM dd yyyy",
        },
        tooltip: {
          enabled: false,
        },
      },
      yaxis: {
        tooltip: {
          enabled: false,
        },
        labels: {
          formatter: function (value: number) {
            return value.toFixed(2);
          },
        },
      },
      stroke: {
        curve: "smooth",
        width: 1,
      },
      dataLabels: {
        enabled: true,
        formatter: function (value: number) {
          return value.toFixed(2);
        },
      },
    };
  }

  getAuditLabels() {
    this.route.data.subscribe((v) => {
      const entity = "FundingCurve" + CurrencyMap.get(this.currency) + "Audit";
      this.auditLabelService
        .GetAll(v["envurl"] + "/Configs/Properties?entity=" + entity)
        .subscribe((res) => (this.auditLabels = res));
    });
  }

  changeCurrencySelection() {
    this.getFundingService();
    this.getAuditLabels();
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
          this.populateChartSeries(this.data[0].TradeDate);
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

  populateChartSeries(start : Date = null ,end : Date = null): void {
    this.searchCriteria.pageNo = 1;
    this.searchCriteria.pageSize = 999999;
    this.searchCriteria.tradeDateStart = start
    this.searchCriteria.tradeDateEnd =
      end || this.searchCriteria.tradeDateStart;
    this._fundingCurveService.Search(this.searchCriteria).subscribe(
      (response: HttpResponse<any[]>) => {

        const seriesByTradeDate = response.body.reduce((groups, curr) => {
          const grp = curr.TradeDate;
          if (!groups[grp]) {
            groups[grp] = {
              series: [],
            };
          }
          groups[grp].series.push({
            x : new Date(curr.MaturityDate),
            y : curr.Rate
          });
          return groups;
        }, []);

        this.chartOptions.series = Object.keys(seriesByTradeDate).map((group) => {
          return {
            name : `Rate [${moment(group).format('D/M/YYYY')}]`,
            data : seriesByTradeDate[group].series
          }
        })/*
        this.rateData = response.body.map((element) => {
          return {
            x: new Date(element.MaturityDate),
            y: element.Rate,
          };
        });

        this.chartOptions.series = [
          {
            name: "Rate ["+ start +"]",
            data: this.rateData,
          },
        ]; */
      },
      (err) => {
        this.rateData = [];
        this.chartOptions.series = [];
      }
    );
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
        name: Date.parse(element.MaturityDate),
        value: element.Rate,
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
    if (this.searchCriteria.tradeDateStart != null) {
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
          this.populateChartSeries(this.searchCriteria.tradeDateStart,this.searchCriteria.tradeDateEnd);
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
    super.Dialog(
      {
        element: element,
        currency: this.currency,
        columns: this.displayedColumns,
      },
      DetailsComponent,
      (result) => {
        this.getPagedList(null);
      },
      "40%"
    );
  }

  Audit(element: any) {
    super.Dialog(
      {
        allColumns: this.auditLabels,
        initialColumns: this.auditLabels.slice(0, 4),
        service: this._fundingCurveAuditService,
        id: element.ID,
        title: "FundingCurve",
      },
      AuditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "80%"
    );
  }

  Edit(element: any) {
    super.Dialog(
      {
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
      EditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Delete(element: any) {
    super.Dialog(
      {
        id: element.ID,
        service: this._fundingCurveAuditService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
          this.getPagedList(null);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Add() {
    super.Dialog(
      {
        currency: this.currency,
        columns: this.displayedColumns,
      },
      AddComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }
}
