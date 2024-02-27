import { Component } from "@angular/core";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PnlReportingService } from "projects/Analytics/src/app/pnl-reporting/services/pnl-reporting.service";
import {
  PnlReportingResultFlatNode,
  PnlReportingResultNode,
  PnlReportingSearchCriteria,
} from "./models/pnl-reporting-search-criteria.model";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { Title } from "@angular/platform-browser";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { ActivatedRoute } from "@angular/router";
import { Folder } from "projects/Deals/src/app/common/basic.model";
import { FolderService } from "projects/Deals/src/app/common/basic.service";
import { takeUntil } from "rxjs/operators";
import {
  MatTreeFlatDataSource,
  MatTreeFlattener,
} from "@angular/material/tree";
import { FlatTreeControl } from "@angular/cdk/tree";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { UntypedFormControl } from "@angular/forms";
import { CashJobHistoryService } from "../cash/cash-jobs/services/cash-job-history.service";
import { DealsJobHistoryService } from "projects/Deals/src/app/jobs/services/deals-job-history.service";
import { CurveConfigJobHistoryService } from "../curve-config/jobs/services/curve-config-job-history.service";
import * as moment from "moment";
import { JobsDetailsComponent } from "./dialogs/jobs-details/jobs-details.component";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { CONSTS } from "src/environments/environment.consts";
import { LabelConfigService } from "src/app/core/ui/components/label-config/services/label-config.service";
@Component({
  selector: "app-pnl-reporting",
  templateUrl: "./pnl-reporting.component.html",
  styleUrls: ["./pnl-reporting.component.scss"],
})
export class PnlReportingComponent extends PswCRUDComponent {
  isLoading = false;
  expanded = false;
  advancedSearch = true;
  // serializedDate = new FormControl((new Date()).toISOString());
  date = new UntypedFormControl(new Date());
  searchCriteria: PnlReportingSearchCriteria;

  allFolders: Folder[] = [];
  cashJobStatus: any = null;
  dealsJobStatus: any = null;
  constructor(
    private _pnlReportingService: PnlReportingService,
    private _folderService: FolderService,
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private titleService: Title,
    private snackBarNotification: MatSnackBar,
    route: ActivatedRoute,
    private cashJobHistoryService: CashJobHistoryService,
    private curveJobService: CurveConfigJobHistoryService,
    private snackbarService: MatSnackBar,
    private labelService: LabelConfigService
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);

    this.searchCriteria = new PnlReportingSearchCriteria();
    this.searchCriteria.OperationDate = moment().format("YYYY-MM-DD");
    // this.searchCriteria.OperationDate="";
    this.getDefaultView(null);
    this.expanded = true;
    this.title = "PnL Reporting";
    this.displayedColumns = this.columns = [
      "Name",
      "Daily",
      "MonthToDate",
      "YearToDate",
    ];
  }

  treeControl = new FlatTreeControl<PnlReportingResultFlatNode>(
    (node) => node.level,
    (node) => node.expandable
  );
  private transformer = (node: PnlReportingResultNode, level: number) => {
    return {
      expandable: !!node.Children && node.Children.length > 0,
      Name: node.Name,
      Daily: node.Daily,
      MonthToDate: node.MonthToDate,
      YearToDate: node.YearToDate,
      level: level,
    };
  };

  treeFlattener = new MatTreeFlattener(
    this.transformer,
    (node) => node.level,
    (node) => node.expandable,
    (node) => node.Children
  );

  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);

  hasChild = (_: number, node: PnlReportingResultFlatNode) => node.expandable;

  ngOnInit(): void {
    super.ngOnInit();
    this.initLists();
    this.cashStatus();
    this.dealsStatus();
  }

  initLists(): void {
    this._folderService
      .getAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.allFolders = res;
      });
  }

  /**
   * Get Default report view filtered by current Date and all folders.
   * @param event
   */
  getDefaultView(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this._pnlReportingService
      .GetDefaultView()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.dataSource.data = response.body;
          // this.listData.sort = this.sort;
          this.isLoadingResults = false;
        },
        (err) => {
          this.dataSource.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }
  applySearchCriteria(event?: PageEvent) {
    // super.applySearchCriteria(event);
    // this.searchCriteria.Bond.IssuerID = this.searchIssuerControl.value.ID;
    // this.searchCriteria.Bond.Isin = this.searchIsinControl.value;
    this.isLoadingResults = true;
    this._pnlReportingService
      .getSearchReportingResult({
        ...this.searchCriteria,
        OperationDate: moment(this.searchCriteria.OperationDate).format(
          "YYYY-MM-DD"
        ),
      })
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.dataSource.data = res.body;
          // this.listData.sort = this.sort;
          this.isLoadingResults = false;
        },
        (err) => {
          this.dataSource.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
  }

  cashStatus(): void {
    this.cashJobHistoryService.Status().subscribe(
      (res) => {
        this.cashJobStatus = {
          allExecuted: res.every((x) => x.ExceptionOccured === null),
          jobsCount: res.length,
          jobs: res,
        };
      },
      (err) => {
        this.cashJobStatus = {
          allExecuted: false,
          jobsCount: 0,
        };
      }
    );
  }
  dealsStatus(): void {
    this.curveJobService.Status().subscribe(
      (res) => {
        this.dealsJobStatus = {
          allExecuted: res.every((x) => x.ExceptionOccured === null),
          jobsCount: res.length,
          jobs: res,
        };
      },
      (err) => {
        this.dealsJobStatus = {
          allExecuted: false,
          jobsCount: 0,
        };
      }
    );
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export PnL Reporting",
        project: CONSTS.CASH_PROJECT_NAME,
        FieldGroups: [
          {
            Label: "Pnl Reporting",
            GroupName: "FieldsNameList",
            SubGroups: [{ Label: "CashReportingFlatModel", SubModel: "" }],
          },
        ],
      },
      width: "70%",
      autoFocus: false,
      maxHeight: "90vh",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.isLoadingResults = true;
        const model = Object.assign(
          {},

          {
            ...this.searchCriteria,
            OperationDate: moment(this.searchCriteria.OperationDate).format(
              "YYYY-MM-DD"
            ),
          },
          ...result
        );
        this._pnlReportingService
          .Download(model, "pnl-reporting.xlsx")
          .subscribe(
            (response) => {
              this.isLoadingResults = false;
            },
            (err) => {
              this.isLoadingResults = false;
              this.snackbarService.open(err.message, "Ok", { duration: 2000 });
            }
          );
      }
    });
  }

  generateLabels() {
    this.labelService.setAPIUrl(CONSTS.CASH_PROJECT_NAME);
    this.labelService.GetProperties("CashFlowFunding").subscribe((res) => {
      res.map((prop) => {
        this.labelService
          .Add({
            DisplayName: prop,
            Group: "General",
            Name: prop,
            BaseModelId: 7,
            IsChecked: true,
          })
          .subscribe((d) => {
            // console.log(prop + " has been saved !");
          });
      });
    });
  }

  showJobsDetails(jobs): void {
    this.dialog.open(JobsDetailsComponent, { data: jobs, width: "60%" });
  }
}
