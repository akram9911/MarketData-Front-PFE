import { Component, OnInit, ViewChild, Inject } from "@angular/core";
import { DealsJob } from "../../models/deals-job.model";
import { DealsJobHistory } from "../../models/deals-job-history.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { DealsJobHistoryService } from "../../services/deals-job-history.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator, LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

@Component({
  selector: "app-history",
  templateUrl: "./history.component.html",
  styleUrls: ["./history.component.scss"],
})
export class HistoryComponent implements OnInit {
  selectedJob: DealsJob;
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
    "PeriodMinutes",
    "Exception",
  ];
  listData: MatTableDataSource<DealsJobHistory>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  constructor(
    public dialogRef: MatDialogRef<HistoryComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _jobHistoryService: DealsJobHistoryService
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

    this._jobHistoryService
      .GetPagedList(this.pageIndex(), this.pageSize, this.selectedJob.ID)
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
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
    this._jobHistoryService
      .GetPagedList(1, 9999999, this.selectedJob.ID)
      .subscribe((data) => {
        this.length = data.body.length;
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
