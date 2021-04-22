import { Component, OnInit, ViewChild } from "@angular/core";
import { BAMCurve } from "./models/bamcurve.model";
import {
  MatTableDataSource,
  MatPaginator,
  MatSort,
  PageEvent,
  MatDialog,
  MatSnackBar,
} from "@angular/material";
import { BAMCurveService } from "./services/bamcurve.service";
import { Title } from "@angular/platform-browser";
import { HttpHeaders, HttpResponse } from "@angular/common/http";
import { DetailsComponent } from "./dialogs/details/details.component";
import { EditComponent } from "./dialogs/edit/edit.component";
import { AddComponent } from "./dialogs/add/add.component";
import { GraphHelpers } from "src/app/core/graphs/graph-helpers";
import * as Titles from "../../../../../src/app/core/common/strings";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { BAMCurveSearchCriteria } from "./models/search/bamcurve-search-criteria.model";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { BAMCURVE_FIELDNAMES } from "../common/fieldnames";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { SHORTDATE } from "src/app/core/common/helpers/helpers";
import { LabelConfigService } from "src/app/core/ui/components/label-config/services/label-config.service";
import { ActivatedRoute } from "@angular/router";
import { AuditComponent } from "src/app/core/ui/components/crud/audit/audit.component";
import { DeleteComponent } from "src/app/core/ui/components/crud/delete/delete.component";
import { BAMCurveAuditService } from "./services/audit/bamcurveaudit.service";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
  NOTIFICATION_EDITED_ELEMENT,
  NOTIFICATION_RESTORED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import * as moment from "moment";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";

@Component({
  selector: "app-bam-curve",
  templateUrl: "./bam-curve.component.html",
  styleUrls: ["./bam-curve.component.scss"],
})
export class BamCurveComponent extends BasicCRUDComponent {
  /**
   * Raw Data used in the graph
   */
  data: BAMCurve[] = [];

  searchCriteria: BAMCurveSearchCriteria;
  advancedSearch: boolean = false;

  public chartOptions: Partial<ApexChartOptions>;

  /**
   * Bam Forward Component constructor*
   */
  constructor(
    private _bamCurveService: BAMCurveService,
    private auditService: BAMCurveAuditService,
    private titleService: Title,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.bamCurveTitle;
    this.displayedColumns = this.columns = [
      "Rate",
      "TradeDate",
      "MaturityDate",
      "CreatedOn",
      "Operations",
    ];
    this.searchCriteria = new BAMCurveSearchCriteria();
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
    this.getPagedList(null);
    this.initChartOptions();
    this.refreshSeries();
  }

  initChartOptions(): void {
    this.chartOptions = {
      title: {
        text: "BAM Curve Analysis",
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
          formatter: function (value: number) {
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

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._bamCurveService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.data = response.body;
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this._bamCurveService);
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
    let criteria = new BAMCurveSearchCriteria();
    criteria.tradeDateStart = start;
    criteria.tradeDateEnd = end || criteria.tradeDateStart;
    this._bamCurveService
      .Search(criteria.tradeDateStart, criteria.tradeDateEnd, 1, 9999)
      .subscribe(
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
          this.chartOptions.series = [];
        }
      );
  }

  /**
   * Graph tick click event.
   */
  onSelect(ev) {
    this.Details(ev.data);
  }
  updateDates(ev) {
    this.searchCriteria.tradeDateStart = this.searchCriteria.tradeDateEnd = SHORTDATE(
      ev.value
    );
  }

  /**
   * Mat Table Filter method. filterValue have two possible types string or Date.
   * in the case of date type the filter method calls searchTradeDateChange
   */
  applySearchCriteria(event?: PageEvent, firstCallIndex = null) {
    if (this.searchCriteria.tradeDateStart != null) {
      super.applySearchCriteria(event, firstCallIndex);
      this._bamCurveService
        .Search(
          this.searchCriteria.tradeDateStart,
          this.searchCriteria.tradeDateEnd ||
            this.searchCriteria.tradeDateStart,
          firstCallIndex || this.pageIndex(),
          this.pageSize
        )
        .subscribe(
          (res) => {
            this.isEmptyResults = false;
            this.listData.data = res.body;
            this.listData.sort = this.sort;
            this.isLoadingResults = false;
            this.updateLength(res.headers, this._bamCurveService);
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
      return event;
    }
  }

  Export() {
    super.Dialog(
      {
        Title: "Export BamCurve",
        FieldGroups: [
          {
            Label: "BAM Curve",
            GroupName: "BamCurveFieldsNameList",
            SubGroups: this.groupLabels("BamCurve"),
          },
        ],
      },
      ExportDialogComponent,
      (result) => {
        if (result != null) {
          this.downloadLoading = true;
          let model = Object.assign({}, this.searchCriteria, ...result);
          this._bamCurveService
            .Download(model, "BAMCurve.xlsx")
            .subscribe((res) => {
              this.downloadLoading = false;
            });
        }
      },
      "60%"
    );
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: BAMCurve) {
    super.Dialog(
      {
        element: element,
        columns: this.displayedColumns,
      },
      DetailsComponent,
      (result) => {
        this.getPagedList(null);
      },
      "40%"
    );
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: BAMCurve) {
    super.Dialog(
      {
        allColumns: this.auditLabels,
        initialColumns: this.auditLabels.slice(0, 4),
        service: this.auditService,
        id: element.ID,
        title: "BamCurve",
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

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: BAMCurve) {
    super.Dialog(
      {
        element: element,
      },
      EditComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_EDITED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: BAMCurve) {
    super.Dialog(
      {
        id: element.ID,
        service: this._bamCurveService,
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

  /**
   * Add Dialog
   */
  Add() {
    super.Dialog(
      {},
      AddComponent,
      (result) => {
        if (result.status == DialogResponseStatus.Success) {
          this.ShowNotification(NOTIFICATION_ADDED_ELEMENT);
          this.getAll();
        }
        if (result.status == DialogResponseStatus.Error) {
          //this.ShowNotification(result.message)
        }
      },
      "40%"
    );
  }
}
