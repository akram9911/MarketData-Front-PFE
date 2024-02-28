import { Component, OnInit, ViewChild, Inject } from "@angular/core";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator, LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { ValuationJob, ValuationJobHistory } from "../../models/valuation-job.model";
import { ValuationJobHistoryService } from "../../services/valuation-job-history.service";
import { CashJobHistoryCriteria } from "projects/Analytics/src/app/cash/cash-jobs/models/search/cash-job-history-criteria.model";

@Component({
  selector: "app-history",
  templateUrl: "./history.component.html",
  styleUrls: ["./history.component.scss"],
})
export class HistoryComponent implements OnInit {
  selectedJob: ValuationJob;
  /**
   * Spinner running boolean flag
   */
  isLoadingResults = true;
  /**
   * Empty data boolean flag
   */
  isEmptyResults = false;
  /**
   * Displayed columns in the MAT Table
   */
  displayedColumns: string[] = [
    "Name",
    "StartDate",
    "EndDate",
    "Cancelled",
    "SingleRecurrence",
    "PeriodMinutes",
    "TimeoutMinutes",
    "Exception",
  ];
  listData: MatTableDataSource<ValuationJobHistory>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  constructor(
    public dialogRef: MatDialogRef<HistoryComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _jobHistoryService: ValuationJobHistoryService
  ) {}

  ngOnInit() {
    this.selectedJob = this.data.element;
    this.getPagedList(null);
  }

  /**
   * Get paginated result set of Job histories
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    const criteria = new CashJobHistoryCriteria();
    criteria.jobName = this.selectedJob.EndUserFriendlyName;
    criteria.pageNo = this.pageIndex();
    criteria.pageSize = this.pageSize;
    this._jobHistoryService.GetPagedListByJobName(criteria).subscribe(
      (response) => {
        this.isEmptyResults = false;
        this.listData = new MatTableDataSource(response);
        this.data = response;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.updateLength();
      },
      (err) => {
        this.listData.data = [];
        this.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
    return event;
  }

  /**
   * update the count of the total list (for pagination usage)
   * @param headers
   */
  private updateLength() {
    const criteria = new CashJobHistoryCriteria();
    criteria.jobName = this.selectedJob.EndUserFriendlyName;
    criteria.pageNo = 1;
    criteria.pageSize = 99999999;
    this._jobHistoryService
      .GetPagedListByJobName(criteria)
      .subscribe((data) => {
        this.length = data.length;
      });
  }

  /**
   * Update the pagination current index
   */
  private pageIndex(): number {
    if (this.paginator.pageIndex != null) {
      return this.paginator.pageIndex + 1;
    }
    return 1;
  }
}
