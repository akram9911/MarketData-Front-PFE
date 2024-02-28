import { Component, OnInit, ViewChild } from "@angular/core";
import { FxforwardService } from "../services/fxforward.service";
import { FXForward } from "../models/fxforward.model";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { HttpResponse } from "@angular/common/http";
import { Currency, CurrencyMap } from "../../common/enums/currency.enum";
import { Title } from "@angular/platform-browser";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AddComponent } from "./dialogs/add/add.component";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { FxForwardSearchCriteria } from "../models/search/fxforward-search-criteria.model";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import * as Titles from "../../common/strings";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";

import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { ActivatedRoute } from "@angular/router";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { FxForwardAuditService } from "../services/audit/fxforwardaudit.service";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import * as moment from "moment";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { CONSTS } from "src/environments/environment.consts";

@Component({
  selector: "app-fx-forward",
  templateUrl: "./fx-forward.component.html",
  styleUrls: ["./fx-forward.component.scss"],
})
export class FxForwardComponent extends PswCRUDComponent {
  data: FXForward[] = [];

  // Currency Selections
  CC1: Currency;
  CC2: Currency;
  currencies = Currency;
  currenciesMap = CurrencyMap;
  COMBOS = [
    {
      CC1: Currency.EUR,
      CC2: Currency.USD,
    },
    {
      CC1: Currency.USD,
      CC2: Currency.GBP,
    },
    {
      CC1: Currency.USD,
      CC2: Currency.JPY,
    },
  ];
  currencyCombo;

  searchCriteria: FxForwardSearchCriteria;

  sortFunction = (a, b) => {
    return a.TradeDate > b.TradeDate || a.MaturityDate > b.MaturityDate
      ? 1
      : -1;
  }

  public chartOptions: Partial<ApexChartOptions>;

  advancedSearch = false;
  /**
   * Fx Forward Component constructor
   * @param _fxforwardService
   * @param titleService
   */
  constructor(
    private _fxforwardService: FxforwardService,
    private _fxforwardAuditService: FxForwardAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.fxforwardTitle;
    this.displayedColumns = this.columns = [
      "Rate",
      "TradeDate",
      "MaturityDate",
      "CreatedOn",
      "Operations",
    ];
    this.searchCriteria = new FxForwardSearchCriteria();
    this.expanded = true;
    this.SEARCH_CONTRAINT = () => {
      if (this.advancedSearch) {
        return (
          this.searchCriteria.tradeDateEnd != null ||
          this.searchCriteria.tradeDateStart != null ||
          this.searchCriteria.maturityDateStart != null ||
          this.searchCriteria.maturityDateEnd != null
        );
      } else {
        return this.searchCriteria.tradeDateStart != null;
      }
    };
  }

  ngOnInit() {
    super.ngOnInit();
    this.currencyCombo = this.COMBOS[0];
    this.getPagedList(null);
    this.initChartOptions();
    this.refreshSeries();
  }

  initChartOptions(): void {
    this.chartOptions = {
      title: {
        text: "Fx Forward Analysis",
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

  /**
   * Refresh the series when the sidebar toggles so the chart views triggers the redraw
   */
  refreshSeries(): void {
    this._sss.NavToogle$.asObservable().subscribe((res) => {
      this.chartOptions.series = [...this.chartOptions.series];
    });
  }

  getPagedList(event?: PageEvent) {
    super.getPagedList(event);
    this._fxforwardService
      .GetPagedList(
        this.pageIndex(),
        this.pageSize,
        this.currencyCombo.CC1,
        this.currencyCombo.CC2
      )
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body.sort(this.sortFunction);

          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._fxforwardService);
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

  /**
   * Generate graph series from the result data
   */
  populateChartSeries(start = null, end = null): void {
    const criteria = { ...this.searchCriteria };
    criteria.pageNo = 1;
    criteria.pageSize = 999999;
    criteria.ccy1 = this.currencyCombo.CC1;
    criteria.ccy2 = this.currencyCombo.CC2;
    criteria.tradeDateStart = start;
    criteria.tradeDateEnd = end || criteria.tradeDateStart;
    this._fxforwardService.SearchCurrency(criteria).subscribe(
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

  applySearchCriteria(event?: PageEvent, firstCallIndex = null) {
    super.applySearchCriteria(event, firstCallIndex);
    this.searchCriteria.pageSize = this.pageSize;
    this.searchCriteria.pageNo = this.pageIndex();
    this.searchCriteria.ccy1 = this.currencyCombo.CC1;
    this.searchCriteria.ccy2 = this.currencyCombo.CC2;
    this._fxforwardService.SearchCurrency(this.searchCriteria).subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData.data = response.body.sort(this.sortFunction);
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this._fxforwardService);
        this.populateChartSeries(
          this.searchCriteria.tradeDateStart,
          this.searchCriteria.tradeDateEnd
        );
      },
      (err) => {
        this.listData.data = [];
        this.data = [];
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
  }

  updateDates(ev) {
    this.searchCriteria.tradeDateStart = this.searchCriteria.tradeDateEnd =
      SHORTDATE(ev.value);
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export FxFowards",
        project : CONSTS.PRICING_PROJECT_NAME,
        FieldGroups: [
          {
            Label: "FxForward",
            GroupName: "FXForwardFieldsNameList",
            SubGroups:  [{Label: 'FXForward'}],
          },
        ],
      },
      width: "60%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        const model = Object.assign({}, this.searchCriteria, ...result);
        this._fxforwardService
          .Download(model, "FxFowards.xlsx")
          .subscribe((res) => {
            this.downloadLoading = false;
          });
      }
    });
  }

  Details(element: FXForward) {
    super.Dialog(
      {
        element,
        currency: this.currencyCombo,
        columns: this.displayedColumns,
      },
      DetailsComponent,
      (result) => {
        this.getPagedList(null);
      },
      "40%"
    );
  }

  Audit(element: FXForward) {
    super.Dialog(
      {
        project : CONSTS.PRICING_PROJECT_NAME,
        entity : 'FXForwardAudit',
        service: this._fxforwardAuditService,
        id: element.ID,
        title: "Fx Forward",
      },
      AuditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "90%"
    );
  }

  Edit(element: FXForward) {
    super.Dialog(
      {
        element,
        currency: this.currencyCombo,
        columns: this.displayedColumns,
      },
      EditComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Delete(element: FXForward) {
    super.Dialog(
      {
        id: element.ID,
        service: this._fxforwardService,
      },
      DeleteComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_DELETED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  Add() {
    super.Dialog(
      {
        currency: this.currencyCombo,
        columns: this.displayedColumns,
      },
      AddComponent,
      (result) => {
        if (result.status === DialogResponseStatus.Success) {
          this.getPagedList(null);
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
        }
        if (result.status == DialogResponseStatus.Error) {
          // this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }
}
