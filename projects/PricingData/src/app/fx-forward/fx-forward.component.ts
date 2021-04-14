import { Component, OnInit, ViewChild } from "@angular/core";
import { FxforwardService } from "./services/fxforward.service";
import { FXForward } from "./models/fxforward.model";
import {
  MatTableDataSource,
  PageEvent,
  MatPaginator,
  MatSort,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { HttpHeaders, HttpResponse } from "@angular/common/http";
import { Currency, CurrencyMap } from "../common/enums/currency.enum";
import { Title } from "@angular/platform-browser";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AddComponent } from "./dialogs/add/add.component";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import { ExportType } from "mat-table-exporter";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { FxForwardSearchCriteria } from "./models/search/fxforward-search-criteria.model";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import * as Titles from "../../../../../src/app/core/common/strings";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { FXFORWARD_FIELDNAMES } from "../common/fieldnames";
import { of } from "rxjs";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { ActivatedRoute } from "@angular/router";
import { LabelConfig } from "src/app/core/ui/components/label-config/models/label-config.model";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { FxForwardAuditService } from "./services/audit/fxforwardaudit.service";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { ChartOptions } from "src/app/apex/example/example.component";
import * as moment from "moment";

@Component({
  selector: "app-fx-forward",
  templateUrl: "./fx-forward.component.html",
  styleUrls: ["./fx-forward.component.scss"],
})
export class FxForwardComponent extends BasicCRUDComponent {
  data: FXForward[] = [];

  //Currency Selections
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
    return (a.TradeDate > b.TradeDate || a.MaturityDate > b.MaturityDate) ? 1 : -1
  }



  public chartOptions: Partial<ChartOptions>;

  advancedSearch: boolean = false;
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
      title : {
        text : 'Fx Forward Analysis'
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

  /**
   * Refresh the series when the sidebar toggles so the chart views triggers the redraw
   */
   refreshSeries() : void {
    this._sss.NavToogle$.asObservable().subscribe(res => {
      this.chartOptions.series = [...this.chartOptions.series]
    })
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
        }
      );
    return event;
  }

  /**
   * Generate graph series from the result data
   */
   populateChartSeries(start  = null ,end = null): void {
    this.searchCriteria.pageNo = 1;
    this.searchCriteria.pageSize = 999999;
    this.searchCriteria.ccy1 = this.currencyCombo.CC1;
    this.searchCriteria.ccy2 = this.currencyCombo.CC2;
    this.searchCriteria.tradeDateStart = start
    this.searchCriteria.tradeDateEnd =
      end || this.searchCriteria.tradeDateStart;
    this._fxforwardService.SearchCurrency(this.searchCriteria).subscribe(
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
        })
      },
      (err) => {
        this.chartOptions.series = [];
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
        this.populateChartSeries(this.searchCriteria.tradeDateStart, this.searchCriteria.tradeDateEnd);
      },
      (err) => {
        this.listData.data = [];
        this.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }

  updateDates(ev) {
    this.searchCriteria.tradeDateStart = this.searchCriteria.tradeDateEnd = SHORTDATE(
      ev.value
    );
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export FxFowards",
        FieldGroups: [
          {
            Label: "FxForward",
            GroupName: "FXForwardFieldsNameList",
            SubGroups: this.groupLabels("FXForward"),
          },
        ],
      },
      width: "60%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        let model = Object.assign({}, this.searchCriteria, ...result);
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
        element: element,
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
        allColumns: this.auditLabels,
        initialColumns: this.auditLabels.slice(0, 4),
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
          //this.ShowNotification(result.message)
        }
      },
      "90%"
    );
  }

  Edit(element: FXForward) {
    super.Dialog(
      {
        element: element,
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
          //this.ShowNotification(result.message)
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
          //this.ShowNotification(result.message)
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
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }
}
