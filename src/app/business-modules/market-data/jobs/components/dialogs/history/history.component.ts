import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import { MarketDataJobsHistoryService } from "../../../services/market-data-jobs-history.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { MarketDataJobHistory } from "../../../models/market-data-job-history.model";
import { HttpHeaders } from "@angular/common/http";
import { MarketDataJobHistorySearchCriteria } from "../../../models/market-data-job-history-criteria.model";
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
    "Template",
    "StartDate",
    "EndDate",
    "Cancelled",
    "SingleRecurrence",
    "PeriodMinutes",
    "TimeoutMinutes",
    "Exception",
  ];
  listData: MatTableDataSource<MarketDataJobHistory>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  constructor(
    public dialogRef: MatDialogRef<HistoryComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _jobHistoryService: MarketDataJobsHistoryService
  ) {}

  ngOnInit() {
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
    const criteria = new MarketDataJobHistorySearchCriteria();
    criteria.jobName = this.data.element.EndUserFriendlyName;
    criteria.pageNo = this.pageIndex();
    criteria.pageSize = this.pageSize;
    this._jobHistoryService.Search(criteria).subscribe(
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
    this._jobHistoryService.Count().subscribe((data) => {
      this.length = data;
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
