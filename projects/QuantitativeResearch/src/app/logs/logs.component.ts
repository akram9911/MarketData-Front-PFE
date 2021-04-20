import { COMMA, ENTER } from "@angular/cdk/keycodes";
import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import {
  MatAutocomplete,
  MatAutocompleteSelectedEvent,
  MatChipInputEvent,
  MatDialog,
  MatSnackBar,
  MatTableDataSource,
  PageEvent,
} from "@angular/material";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { Observable } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { DetailsComponent } from "./dialogs/details/details.component";
import { LogEntrySearchCriteria } from "./models/log-entry-search-criteria.model";
import { LogEntry } from "./models/log-entry.model";
import { LogTag } from "./models/tag.model";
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
    "DealApi",
    "Support",
  ];

  levels = ["Trace", "Debug", "Info", "Warn", "Error", "Fatal"];

  allTags: string[] = [
    "Job",
    "Email Request",
    "Database Interaction",
    "CRUD OP",
  ];

  constructor(
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute,
    private _logService: LogService,
    private fb: FormBuilder,
    private excelService : ExcelService
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Logs";
    this.displayedColumns = this.columns = [
      "Date",
      "ProjectName",
      "Level",
      "Message",
      "Username",
      "Operations",
    ];
    this.searchCriteria = new LogEntrySearchCriteria();
    this.SEARCH_CONTRAINT = () => {
      return true;
    };
    this.expanded = true;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.isLoadingResults = false;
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
    this.filteredTags = this.tagCtrl.valueChanges.pipe(
      startWith(null),
      map((t: string | null) => (t ? this._filter(t) : this.allTags.slice()))
    );
  }

  visible = true;
  selectable = true;
  removable = true;
  separatorKeysCodes: number[] = [ENTER, COMMA];
  tagCtrl = new FormControl();
  filteredTags: Observable<string[]>;
  tags: string[] = [];

  @ViewChild("tagInput") tagInput: ElementRef<HTMLInputElement>;
  @ViewChild("auto") matAutocomplete: MatAutocomplete;
  add(event: MatChipInputEvent): void {
    const input = event.input;
    const value = event.value;

    if ((value || "").trim()) {
      this.tags.push(value.trim());
    }

    // Reset the input value
    if (input) {
      input.value = "";
    }

    this.tagCtrl.setValue(null);
  }

  remove(tag: string): void {
    const index = this.tags.indexOf(tag);

    if (index >= 0) {
      this.tags.splice(index, 1);
    }
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    this.tags.push(event.option.viewValue);
    this.tagInput.nativeElement.value = "";
    this.tagCtrl.setValue(null);
  }

  private _filter(value: string): string[] {
    const filterValue = value.toLowerCase();

    return this.allTags.filter(
      (fruit) => fruit.toLowerCase().indexOf(filterValue) === 0
    );
  }

  search(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this.isLoadingResults = true;
    this.searchCriteria = {...this.searchForm.value}
    this.searchCriteria.TagList = this.tags
    this._logService
      .Search(this.searchCriteria, this.pageIndex(), this.pageSize)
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
    return event;
  }

  Details(element: LogEntry): void {
    super.Dialog(
      element,
      DetailsComponent,
      (result) => {
        //
      },
      "80%",
      "80%"
    );
  }

  Export() : void {
      this.excelService.exportAsExcelFile(
        this.listData.data,
        "Logs"
      );

  }
}
