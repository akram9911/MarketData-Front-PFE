import { COMMA, ENTER } from "@angular/cdk/keycodes";
import { Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import {
  UntypedFormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from "@angular/forms";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { Observable } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
import { DetailsComponent } from "./dialogs/details/details.component";
import { LogEntrySearchCriteria } from "./models/log-entry-search-criteria.model";
import { LogEntry } from "./models/log-entry.model";
import { LogTag } from "./models/tag.model";
import { LogService } from "./services/log.service";
import { extendMoment } from "moment-range";
import * as moment from "moment";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import {
  MatLegacyAutocomplete as MatAutocomplete,
  MatLegacyAutocompleteSelectedEvent as MatAutocompleteSelectedEvent,
} from "@angular/material/legacy-autocomplete";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatLegacyChipInputEvent as MatChipInputEvent } from "@angular/material/legacy-chips";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

const extendedMoment = extendMoment(moment);

@Component({
  selector: "app-logs",
  templateUrl: "./logs.component.html",
  styleUrls: ["./logs.component.scss"],
})
export class LogsComponent extends PswCRUDComponent {
  searchCriteria: LogEntrySearchCriteria;
  searchForm: UntypedFormGroup;

  // lists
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

  visible = true;
  selectable = true;
  removable = true;
  separatorKeysCodes: number[] = [ENTER, COMMA];
  tagCtrl = new UntypedFormControl();
  filteredTags: Observable<string[]>;
  tags: string[] = [];

  @ViewChild("tagInput") tagInput: ElementRef<HTMLInputElement>;
  @ViewChild("auto") matAutocomplete: MatAutocomplete;

  public chartOptions: Partial<ApexChartOptions>;
  loadingChart = true;
  fatalCount = 0;

  constructor(
    private titleService: Title,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private _sss: SidebarStateService,
    route: ActivatedRoute,
    private _logService: LogService,
    private fb: UntypedFormBuilder,
    private excelService: ExcelService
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
    this.expanded = false;
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.isLoadingResults = false;
    this.initSearchForm();
    this.initChartOptions();
    this.getErrorStats();

    this._sss.NavToogle$.subscribe((res) => {
      this.chartOptions.series = [...this.chartOptions.series];
    });
  }

  scroll(id: string) {
    const el = document.getElementById(id);
    el.scrollIntoView({
      behavior: "smooth",
      block: "start",
      inline: "nearest",
    });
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

  initChartOptions(): void {
    this.chartOptions = {
      chart: {
        height: 160,
        type: "area",
        sparkline: {
          enabled: true,
        },
      },
      title: {
        text: "Platform Errors",
        offsetX: 30,
        style: {
          fontSize: "24px",
        },
      },
      subtitle: {
        text: "the last 7 days",
        offsetX: 30,
        style: {
          fontSize: "14px",
        },
      },
      fill: {
        opacity: 1,
      },
      series: [
        /* {
        name : "Error Count",
        data : this.testSeries,
        color : '#ff0808'
      } */
      ],
      xaxis: {
        type: "datetime",
        labels: {
          format: "MMM dd",
        },
      },
      stroke: {
        curve: "straight",
        width: 1,
      },
      grid: {
        show: false,
      },
    };
  }

  add(event: MatChipInputEvent): void {
    const input = event.chipInput.inputElement;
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
    } else {
      this.paginator.pageIndex = 0;
      this.pageSize = DEFAULT_PAGE_SIZE;
    }
    this.isLoadingResults = true;
    this.searchCriteria = { ...this.searchForm.value };
    this.searchCriteria.TagList = this.tags;
    this._logService
      .Search(this.searchCriteria, this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.listData = new MatTableDataSource(res.body);
          this.updateLength(res.headers, this._logService);
          this.isLoadingResults = false;
          this.scroll("datatable");
        },
        (err) => {
          this.listData.data = [];
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  getErrorStats(): void {
    const criteria = new LogEntrySearchCriteria();
    criteria.StartDate = moment().subtract(7, "days").toString();
    criteria.EndDate = moment().toString();
    criteria.Level = "Error";
    this._logService.Search(criteria, 1, 999999).subscribe(
      (res) => {
        this.groupErrorStats(res.body);
        this.loadingChart = false;
      },
      (err) => {
        this.chartOptions.series = [
          {
            name: "Error count",
            data: [],
          },
        ];
        this.loadingChart = false;
      }
    );
    criteria.Level = "Fatal";
    criteria.StartDate = moment().toString();
    criteria.EndDate = moment().toString();

    this._logService.Search(criteria, 1, 999999).subscribe(
      (res) => {
        this.fatalCount = res.body.length;
      },
      (err) => {
        this.fatalCount = 0;
      }
    );
  }

  groupErrorStats(data: LogEntry[]): void {
    const groups = data.reduce((groups, curr) => {
      const grp = moment(curr.Date).format("D-M-YYYY");
      if (!groups[grp]) {
        groups[grp] = 0;
      }
      groups[grp]++;
      return groups;
    }, []);

    // Get a dates range to fill null series
    const range = extendedMoment.range(moment().subtract(7, "days"), moment());

    const errorData = [];
    for (const day of range.by("day")) {
      if (groups[day.format("D-M-YYYY")] != null) {
        console.log(groups);
        console.log(day.format("D-M-YYYY"));
        errorData.push({
          y: groups[day.format("D-M-YYYY")],
          x: moment(day.format("D-M-YYYY"), "D-M-YYYY").toDate(),
        });
      } else {
        errorData.push({
          y: 0,
          x: moment(day.format("D-M-YYYY"), "D-M-YYYY").toDate(),
        });
      }
    }

    this.chartOptions.series = [
      {
        name: "Error count",
        data: errorData,
        color: "#ff0808",
      },
    ];

    console.log(errorData);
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

  Export(): void {
    this.excelService.exportAsExcelFile(this.listData.data, "Logs");
  }
}
