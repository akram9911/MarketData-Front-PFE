import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { ZeroCouponService } from "./services/zero-coupon.service";
import * as Titles from "../common/strings";
import { ZeroCouponSearchCriteria } from "./models/search/zero-coupon-search-criteria.model";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { ZeroCoupon } from "./models/zero-coupon.model";
import { SHORTDATE } from "src/app/core/common";
import { PageEvent } from "@angular/material/paginator";
import { HttpResponse } from "@angular/common/http";
import * as moment from "moment";

@Component({
  selector: "app-zero-coupon",
  templateUrl: "./zero-coupon.component.html",
  styleUrls: ["./zero-coupon.component.scss"],
})
export class ZeroCouponComponent extends PswCRUDComponent {
  data;
  //Apex chart config
  chartOptions: Partial<ApexChartOptions>;

  searchCriteria: ZeroCouponSearchCriteria;
  advancedSearch: boolean = false;

  constructor(
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute,
    private zcService: ZeroCouponService
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.zeroCouponTitle;
    this.displayedColumns = this.columns = [
      "Rate",
      "TradeDate",
      "MaturityDate",
      "CreatedOn",
      "Operations",
    ];
    this.searchCriteria = new ZeroCouponSearchCriteria();
    this.expanded = true;
    this.SEARCH_CONTRAINT = () => {
      if (this.advancedSearch) {
        return (
          this.searchCriteria.TradeDateStart != null ||
          this.searchCriteria.TradeDateEnd != null
        );
      } else {
        return this.searchCriteria.TradeDateStart != null;
      }
    };
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getPagedList(null);
    this.initChartOptions();
    this._sss.NavToogle$.subscribe(res => {
      this.refreshSeries();
    })
  }

  refreshSeries() : void {
    this.chartOptions.series = [...this.chartOptions.series]
  }

  initChartOptions(): void {
    this.chartOptions = {
      title: {
        text: "Zero Coupon Curve Analysis",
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

  getPagedList(event : PageEvent): PageEvent {
    super.getPagedList(event);
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this.zcService.GetPagedList(this.pageIndex(), this.pageSize).subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData.data = response.body;
        this.data = response.body;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this.zcService);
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

  applySearchCriteria(event?: PageEvent, firstCallIndex = null) {
    if (this.searchCriteria.TradeDateStart != null) {
      super.applySearchCriteria(event, firstCallIndex);
      this.zcService
        .Search(
          this.searchCriteria.TradeDateStart,
          this.searchCriteria.TradeDateEnd ||
            this.searchCriteria.TradeDateStart,
          firstCallIndex || this.pageIndex(),
          this.pageSize
        )
        .subscribe(
          (res) => {
            this.isEmptyResults = false;
            this.listData.data = res.body;
            this.listData.sort = this.sort;
            this.isLoadingResults = false;
            this.updateLength(res.headers, this.zcService);
            this.populateChartSeries(
              this.searchCriteria.TradeDateStart,
              this.searchCriteria.TradeDateEnd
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

   /**
   * Generate graph series from the result data
   */
    populateChartSeries(start = null, end = null): void {
      let criteria = new ZeroCouponSearchCriteria();
      criteria.TradeDateStart = start;
      criteria.TradeDateEnd = end || criteria.TradeDateStart;
      this.zcService
        .Search(criteria.TradeDateStart, criteria.TradeDateEnd, 1, 9999)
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


  onSelect(ev) {
    this.Details(ev.data);
  }
  updateDates(ev) {
    this.searchCriteria.TradeDateStart = this.searchCriteria.TradeDateEnd =
      SHORTDATE(ev.value);
  }

  Export() {
    /*  super.Dialog(
      {
        Title: "Export Zero Coupon",
        FieldGroups: [
          {
            Label: "Zero Coupon Curve",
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
    ); */
  }
  Add(): void {}
  Edit(model: ZeroCoupon): void {}
  Delete(model: ZeroCoupon): void {}
  Details(model: ZeroCoupon): void {}
  Audit(model: ZeroCoupon): void {}
}
