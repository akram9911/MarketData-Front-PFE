import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialog, MatSnackBar, MatTableDataSource } from "@angular/material";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { takeUntil } from "rxjs/operators";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { LogEntrySearchCriteria } from "./models/log-entry-search-criteria.model";
import { LogService } from "./services/log.service";

@Component({
  selector: "app-logs",
  templateUrl: "./logs.component.html",
  styleUrls: ["./logs.component.scss"],
})
export class LogsComponent extends BasicCRUDComponent {
  searchCriteria: LogEntrySearchCriteria;
  searchForm: FormGroup;

  //lists
  projects = [
    "ReferentialApi",
    "MarketDataConnector",
    "MarketData",
    "PricingDataApi",
    "Support",
  ];

  levels = ["Trace", "Debug", "Info", "Warn", "Error", "Fatal"];

  constructor(
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute,
    private _logService: LogService,
    private fb: FormBuilder
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Logs";
    this.displayedColumns = this.columns = [
      "Date",
      "Level",
      "Message",
      "Username",
      "Operations",
    ];
    this.searchCriteria = new LogEntrySearchCriteria();
    this.SEARCH_CONTRAINT = () => {
      return true;
    };
    this.expanded = true
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.isLoadingResults = false
    this.initSearchForm();
  }

  initSearchForm(): void {
    this.searchForm = this.fb.group({
      ProjectName: [],
      Level: [],
      StartDate: [],
      EndDate: [],
      UserName: [],
      Message: [],
      TagList: [],
    });
  }

  search(): void {
    this.isLoadingResults = true;
    this._logService
      .Search(this.searchForm.value, this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.listData = new MatTableDataSource(res.body);
          this.updateLength(res.headers, this._logService);
          this.isLoadingResults = false;
        },
        (err) => {
          this.listData.data = [];
          this.isLoadingResults = false;
        }
      );
  }
}
