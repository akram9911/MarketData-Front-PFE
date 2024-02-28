import { Component, OnInit } from '@angular/core';
import { MatLegacyDialog as MatDialog } from '@angular/material/legacy-dialog';
import { LegacyPageEvent as PageEvent } from '@angular/material/legacy-paginator';
import { MatLegacySnackBar as MatSnackBar } from '@angular/material/legacy-snack-bar';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import * as moment from 'moment';
import { SHORTDATE } from 'src/app/core/common';
import { SidebarStateService } from 'src/app/core/services/singelton/sidebar-state.service';
import { AuditComponent } from 'src/app/core/ui/components/crud/audit/audit.component';
import { DeleteComponent } from 'src/app/core/ui/components/crud/delete/delete.component';
import { PswCRUDComponent } from 'src/app/core/ui/components/psw-crud/psw-crud.component';
import { NOTIFICATION_RESTORED_ELEMENT } from 'src/app/core/ui/helpers/notification-messages';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { ApexChartOptions } from 'src/app/modules/apex/models/apex-chart-options.model';
import { ZeroCouponSearchCriteria } from '../../zero-coupon/models/search/zero-coupon-search-criteria.model';
import { ZeroCoupon } from '../../zero-coupon/models/zero-coupon.model';
import { ZeroCouponAuditService } from '../../zero-coupon/services/audit/zero-coupon-audit.service';
import { ZeroCouponService } from '../../zero-coupon/services/zero-coupon.service';
import { BamCurveExtendedService } from '../services/bam-curve-extended.service';
import * as Titles from '../../common/strings';
import { BamCurveExtendedSearchCriteria } from '../models/search/bam-curve-extended-search-criteria.model';
import { HttpResponse } from '@angular/common/http';
import { AddComponent } from './dialogs/add/add.component';
import { EditComponent } from './dialogs/edit/edit.component';
import { DetailsComponent } from './dialogs/details/details.component';
import { BamCurveExtendedAuditService } from '../services/audit/bam-curve-extended-audit.service';
import { ExportDialogComponent } from 'src/app/core/ui/components/export-dialog/export-dialog.component';
import { CONSTS } from 'src/environments/environment.consts';

@Component({
  selector: 'app-bam-curve-extended',
  templateUrl: './bam-curve-extended.component.html',
  styleUrls: ['./bam-curve-extended.component.scss']
})
export class BamCurveExtendedComponent extends PswCRUDComponent {

  data;
  // Apex chart config
  chartOptions: Partial<ApexChartOptions>;

  searchCriteria: ZeroCouponSearchCriteria;
  advancedSearch = false;

  constructor(
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute,
    private bamCurveEService: BamCurveExtendedService,
    private auditService: BamCurveExtendedAuditService
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = Titles.bamCurveExtendedTitle;
    this.displayedColumns = this.columns = [
      "Rate",
      "TradeDate",
      "MaturityDate",
      "CreatedOn",
      "Operations",
    ];
    this.searchCriteria = new BamCurveExtendedSearchCriteria();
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
    this._sss.NavToogle$.subscribe((res) => {
      this.refreshSeries();
    });
  }

  refreshSeries(): void {
    this.chartOptions.series = [...this.chartOptions.series];
  }

  initChartOptions(): void {
    this.chartOptions = {
      title: {
        text: "Bam Curve Extended Curve Analysis",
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

  getPagedList(event: PageEvent): PageEvent {
    super.getPagedList(event);
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this.bamCurveEService.GetPagedList(this.pageIndex(), this.pageSize).subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData.data = response.body;
        this.data = response.body;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength(response.headers, this.bamCurveEService);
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
      this.bamCurveEService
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
            this.updateLength(res.headers, this.bamCurveEService);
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
    const criteria = new ZeroCouponSearchCriteria();
    criteria.TradeDateStart = start;
    criteria.TradeDateEnd = end || criteria.TradeDateStart;
    this.bamCurveEService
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
      super.Dialog(
      {
        Title: "Export Bam Curve Extended",
        project : CONSTS.PRICING_PROJECT_NAME,
        FieldGroups: [
          {
            Label: "Bam Curve Extended",
            GroupName: "BamCurveExtendedFieldsNameList",
            SubGroups:[{Label : 'BamCurveExtended'}],
          },
        ],
      },
      ExportDialogComponent,
      (result) => {
        if (result != null) {
          this.downloadLoading = true;
          const model = Object.assign({}, this.searchCriteria, ...result);
          this.bamCurveEService
            .Download(model, "BAMCurveExtended.xlsx")
            .subscribe((res) => {
              this.downloadLoading = false;
            });
        }
      },
      "60%"
    );
  }
  Add(): void {
     super.Dialog({}, AddComponent, (res: DialogResponse) => {
      if (res.status == DialogResponseStatus.Success) {
        this.pagination(null);
        this.snackBarNotification.open("Element added successfully !", "Ok", {
          duration: 1000,
        });
      }
    });
  }
  Edit(model: ZeroCoupon): void {
    super.Dialog(model, EditComponent, (res: DialogResponse) => {
      if (res.status == DialogResponseStatus.Success) {
        this.pagination(null);
        this.snackBarNotification.open(
          "Element has been updated successfully !",
          "Ok",
          { duration: 1000 }
        );
      }
    });
  }

  Delete(model: ZeroCoupon): void {
    super.Dialog(
      { id: model.ID, service: this.bamCurveEService },
      DeleteComponent,
      (res: DialogResponse) => {
        if (res.status == DialogResponseStatus.Success) {
          this.pagination(null);
          this.snackBarNotification.open(
            "Element has been deleted successfully ! ",
            "Ok",
            { duration: 1000 }
          );
        }
      }
    );
  }

  Details(model: ZeroCoupon): void {
   super.Dialog(
      model,
      DetailsComponent,
      (res) => {
        // nothing for now
      },
      "60%"
    );
  }

  Audit(model: ZeroCoupon): void {
    super.Dialog({
      project : CONSTS.PRICING_PROJECT_NAME,
      entity : 'BamCurveExtendedAudit',
      service: this.auditService,
      id: model.ID,
      title: this.title,
    }, AuditComponent, (res => {
      if (res.status === DialogResponseStatus.Success) {
        this.getPagedList(null);
        this.ShowNotification(NOTIFICATION_RESTORED_ELEMENT);
      }
      if (res.status == DialogResponseStatus.Error) {
        // this.ShowNotification(result.message)
      }
    }), '70%');
  }

}
