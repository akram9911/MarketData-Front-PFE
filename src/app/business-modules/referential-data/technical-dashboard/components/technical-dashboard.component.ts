import { Component, OnInit, ViewChild } from "@angular/core";
import { GeneralInfoErrorService } from "../../home/services/general-info-error.service";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { Title } from "@angular/platform-browser";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { HttpHeaders } from "@angular/common/http";
import { GeneralInfoError } from "../../home/models/general-info-error.model";
import { DetailsComponent } from "./dialogs/details/details.component";
import { GenerlaInfoErrorSearchCriteria, ErrorTypes } from "../../home/models/search/general-error-search-criteria.model";
import * as moment from "moment";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator, LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { GeneralInfoService } from "../../home/services/general-info.service";

@Component({
  selector: "app-technical-dashboard",
  templateUrl: "./technical-dashboard.component.html",
  styleUrls: ["./technical-dashboard.component.scss"],
})
export class TechnicalDashboardComponent implements OnInit {
  title = "Technical Dashboard";
  /**
   * Mat Table DataSource
   */
  listData;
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
    "DataSourceType",
    "Type",
    "Description",
    "Operations",
  ];

  /**
   * Paginator view child
   */
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  /**
   * Sort view child
   */
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  length = 0;
  pageSize = DEFAULT_PAGE_SIZE;
  pageSizeOptions: number[] = [10, 25, 100, 1000];
  pageEvent: PageEvent;

  expanded = false;

  searchCriteria: GenerlaInfoErrorSearchCriteria =
    new GenerlaInfoErrorSearchCriteria();
  errorTypesEnum = ErrorTypes;

  ErrorsCount = [];

  apiStatus = false;
  dbStatus = false;

  constructor(
    private generalInfoErrorService: GeneralInfoErrorService,
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    private infoService: GeneralInfoService
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle("CDG Capital - " + this.title);
    this.getPagedList(null);
    this.getTodayStats();
    this.initCriteria();
    this._sss.setIsNavDisabled(false);

    this.updateStatuses();
  }

  /**
   * Get paginated result set
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this.generalInfoErrorService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource<GeneralInfoError>(res.body);
          this.listData.sort = this.sort;
          this.isLoadingResults = false;
          this.updateLength(res.headers);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  getTodayStats(): void {
    this.ErrorsCount = [];
    Object.keys(ErrorTypes).filter((key) => {
      if (!isNaN(Number(ErrorTypes[key]))) {
        this.generalInfoErrorService
          .Search({
            startDate: moment()
              .set("hour", 0)
              .set("minute", 0)
              .set("second", 0)
              .toDate(),
            endDate: moment()
              .set("hour", 23)
              .set("minute", 59)
              .set("second", 59)
              .toDate(),
            errorTypes: ErrorTypes[key],
          })
          .subscribe(
            (res) => {
              this.ErrorsCount.push([key, res.length]);
            },
            (err) => {
              this.ErrorsCount.push([key, 0]);
            }
          );
      }
    });
  }

  updateStatuses() {
    const this1 = this;
    setTimeout(() => {
      this.infoService.GetApiStatus().subscribe(
        (res) => (this.apiStatus = true),
        (err) => (this.apiStatus = false)
      );
      this.infoService.GetDBStatus().subscribe(
        (res) => (this.dbStatus = true),
        (err) => (this.dbStatus = false)
      );
    }, 5000);
  }

  /**
   * update the count of the total list (for pagination usage)
   * @param headers
   */
  private updateLength(headers: HttpHeaders) {
    if (headers.has("X-Total-Count-Found")) {
      this.length = Number(headers.get("X-Total-Count-Found"));
    } else {
      this.generalInfoErrorService.Count().subscribe((data) => {
        this.length = data;
      });
    }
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

  initCriteria(): void {
    this.searchCriteria.startDate = new Date();
    this.searchCriteria.endDate = new Date();
  }

  applySearchCriteria(): void {
    this.isLoadingResults = true;
    this.generalInfoErrorService.Search(this.searchCriteria).subscribe(
      (res) => {
        this.isEmptyResults = false;
        this.listData.data = res;
        this.listData.sort = this.sort;
        this.isLoadingResults = false;
        this.length = res.length;
      },
      (err) => {
        this.listData.data = [];
        this.isEmptyResults = true;
        this.isLoadingResults = false;
      }
    );
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: GeneralInfoError) {
    const dialogRef = this.dialog.open(DetailsComponent, {
      data: element,
      width: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === 1) {
        this.getPagedList(null);
      }
    });
  }
}
