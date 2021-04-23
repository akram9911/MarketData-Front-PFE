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
import * as moment from "moment";
import { Observable } from "rxjs";
import { map, startWith, takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { BasicCRUDComponent } from "src/app/core/ui/components/basic-crud/basic-crud.component";
import { ApexChartOptions } from "src/app/modules/apex/models/apex-chart-options.model";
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
    //this.getErrorStats();

    this._sss.NavToogle$.subscribe(res => {
      this.chartOptions.series = [...this.chartOptions.series];
    })
  }

  testSeries = [
    {
      x : new Date(2021,4,16),
      y : 18
    },
    {
      x : new Date(2021,4,17),
      y : 9
    },
    {
      x : new Date(2021,4,18),
      y : 11
    },
    {
      x : new Date(2021,4,19),
      y : 4
    },
    {
      x : new Date(2021,4,20),
      y : 9
    },
    {
      x : new Date(2021,4,21),
      y : 5
    },
    {
      x : new Date(2021,4,22),
      y : 2
    }
  ]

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

  initChartOptions() : void {
    this.chartOptions = {
      chart: {
        height: 160,
        type: "area",
        sparkline : {
          enabled: true
        },

      },
      title: {
        text: 'Platform Errors',
        offsetX: 30,
        style: {
          fontSize: '24px',
        }
      },
      subtitle: {
        text: 'the last 7 days',
        offsetX: 30,
        style: {
          fontSize: '14px',
        }
      },
      fill: {
        opacity: 1,
      },
      series: [{
        name : "Error Count",
        data : this.testSeries,
        color : '#ff0808'
      }],
      xaxis : {
        type : 'datetime',
        labels: {
          format: 'MMM dd',
        },

      },
      stroke: {
        curve : 'straight',
        width : 1,
      },
      grid : {
        show : false
      }
    };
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
        },
        (err) => {
          this.listData.data = [];
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  public chartOptions: Partial<ApexChartOptions>;
  getErrorStats(): void {
    const criteria = new LogEntrySearchCriteria();
    criteria.StartDate = moment().subtract(7, "days").toString();
    criteria.EndDate = moment().toString();
    criteria.Level = "Error";
    this._logService.Search(criteria, 1, 999999).subscribe(
      (res) => {},
      (err) => {
        this.chartOptions.series = [];
      }
    );
  }

  groupErrorStats(data: LogEntry[]): void {
    const groups = data.reduce((groups, curr) => {
      const grp = curr.Date.toString()
      if (!groups[grp]) {
        groups[grp] = 0;
      }
      groups[grp]++;
      return groups;
    }, []);

    this.chartOptions.series = [
      {
        name: "Error count",
        data: Object.keys(groups).map((group) => {
          return {
            x: new Date(group),
            y: groups[group],
          };
        }),
      },
    ];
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
