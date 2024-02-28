import { Component } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { HttpResponse } from "@angular/common/http";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AddComponent } from "./dialogs/add/add.component";
import { Title } from "@angular/platform-browser";
import { registerLocaleData } from "@angular/common";
import * as _ from "lodash";
import * as Titles from "../../common/strings";
import Localfr from "@angular/common/locales/fr";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { FundingCurveSearchCriteria } from "../models/search/fundingcurve-search-criteria.model";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { FUNDINGCURVE_FIELDNAMES } from "../../common/fieldnames";
import { CurveService } from "../services/curve.service";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { Currency, CurrencyMap } from "../../common/enums/currency.enum";
import { FundingCurveAuditServiceFactory } from "../services/audit/funding-curve-audit-factory";
import { FundingCurveServiceFactory } from "../services/funding-curve-factory";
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
import * as moment from "moment";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { CONSTS } from "src/environments/environment.consts";
registerLocaleData(Localfr, "fr");

/**
 * Pricinpal Component for funding Curve
 */
@Component({
  selector: "app-funding-curve",
  templateUrl: "./funding-curve.component.html",
  styleUrls: ["./funding-curve.component.scss"],
})
export class FundingCurveComponent extends PswCRUDComponent {
  currencies = Currency;
  currenciesMap = CurrencyMap;
  searchCriteria: FundingCurveSearchCriteria;
  advancedSearch = false;
  public chartOptions: Partial<ApexChartOptions>;

  constructor(
    route: ActivatedRoute,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private _curveService: CurveService
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.fundingCurveTitle;
    this.displayedColumns = this.columns = [
      "Rate",
      "DiscountFactor",
      "TradeDate",
      "MaturityDate",
      "CreatedOn",
      "Operations",
    ];
    this.searchCriteria = new FundingCurveSearchCriteria();
    this.searchCriteria.currency = Currency.EUR;
    this.expanded = true;
    this.SEARCH_CONTRAINT = () => {
      return (
        this.searchCriteria.tradeDateEnd != null ||
        this.searchCriteria.tradeDateStart != null
      );
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.getPagedList(null);
    this.initChartOptions();
    this.refreshSeries();
  }

  /**
   * Refresh the series when the sidebar toggles so the chart views triggers the redraw
   */
  refreshSeries(): void {
    this._sss.NavToogle$.asObservable().subscribe((res) => {
      this.chartOptions.series = [...this.chartOptions.series];
    });
  }

  changeDisplayColumns() {
    if (this.searchCriteria.currency == Currency.MAD) {
      this.displayedColumns = this.columns = [
        "Rate",
        "TradeDate",
        "MaturityDate",
        "CreatedOn",
        "Operations",
      ];
    } else {
      this.displayedColumns = this.columns = [
        "Rate",
        "DiscountFactor",
        "TradeDate",
        "MaturityDate",
        "CreatedOn",
        "Operations",
      ];
    }
  }

  initChartOptions(): void {
    this.chartOptions = {
      title: {
        text: "Funding Curve Analysis",
      },
      chart: {
        height: 250,
        type: "line",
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
        labels: {
          show: true,
          formatter(value: number) {
            return value.toFixed(2);
          },
        },
      },
      stroke: {
        width: 3,
      },
      noData: {
        text: "No Data",
        align: "center",
        verticalAlign: "middle",
        offsetX: 0,
        offsetY: 0,
        style: {
          color: "#202E33",
          fontSize: "20px",
          fontFamily: "Roboto",
        },
      },
    };
  }

  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._curveService
      .GetPagedList({
        currency: this.searchCriteria.currency,
        pageNo: this.pageIndex(),
        pageSize: this.pageSize,
      })
      .subscribe(
        (response) => {
          this.changeDisplayColumns();
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._curveService);
          this.populateChartSeries(response.body[0].TradeDate);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
          this.chartOptions.series = [
            {
              name: "Rate",
              data: [],
            },
          ];
        }
      );
    return event;
  }

  populateChartSeries(start: Date = null, end: Date = null): void {
    const criteria = new FundingCurveSearchCriteria();
    criteria.pageNo = 1;
    criteria.pageSize = 999999;
    criteria.tradeDateStart = start;
    criteria.tradeDateEnd = end || criteria.tradeDateStart;
    criteria.currency = this.searchCriteria.currency;
    this._curveService.Search(criteria).subscribe(
      (response: HttpResponse<any[]>) => {
        const seriesByTradeDate = response.body.reduce((groups, curr) => {
          const grp = curr.TradeDate;
          if (!groups[grp]) {
            groups[grp] = {
              series: [],
            };
          }
          groups[grp].series.push({
            x: new Date(curr.MaturityDate),
            y: curr.Rate,
          });
          return groups;
        }, []);

        this.chartOptions.series = Object.keys(seriesByTradeDate).map(
          (group) => {
            return {
              name: `Rate [${moment(group).format("D/M/YYYY")}]`,
              data: seriesByTradeDate[group].series,
            };
          }
        );
      },
      (err) => {
        this.chartOptions.series = [
          {
            name: "Rate",
            data: [],
          },
        ];
      }
    );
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
      this._curveService.Search(this.searchCriteria).subscribe(
        (response: HttpResponse<any[]>) => {
          this.changeDisplayColumns();
          this.listData.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.isEmptyResults = false;
          this.updateLength(response.headers, this._curveService);
          this.populateChartSeries(
            this.searchCriteria.tradeDateStart,
            this.searchCriteria.tradeDateEnd
          );
        },
        (err) => {
          this.isLoadingResults = false;
          this.listData.data = [];
          this.isEmptyResults = true;
          this.chartOptions.series = [
            {
              name: "Rate",
              data: [],
            },
          ];
        }
      );
      return event;
    } else {
      this.getPagedList(event);
    }
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export FundingCurve",
        project: CONSTS.PRICING_PROJECT_NAME,
        FieldGroups: [
          {
            Label: "Funding Curve",
            GroupName: "Fields",
            SubGroups: [{ Label: "FundingCurveUSD" }],
          },
        ],
      },
      width: "60%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        const model = this.transformFieldsResult(result[0].Fields);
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
      CurrencyIdList: [this.searchCriteria.currency],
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

  // CRUD Dialog injections
  Details(element: any) {
    super.Dialog(
      {
        element,
        currency: this.searchCriteria.currency,
        columns: this.displayedColumns,
      },
      DetailsComponent,
      (result) => {
        //this.getPagedList(null);
      },
      "40%"
    );
  }
}
