import {
  animate,
  state,
  style,
  transition,
  trigger,
} from "@angular/animations";
import { Component, OnInit, ViewChild } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator, LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { Title } from "@angular/platform-browser";
import { toJSDate } from "@ng-bootstrap/ng-bootstrap/datepicker/ngb-calendar";
import * as moment from "moment";
import { FolderService } from "projects/Deals/src/app/common/basic.service";
import { forkJoin } from "rxjs";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { CONSTS } from "src/environments/environment.consts";
import { Cash } from "./models/cash.model";
import { CashflowFunding } from "./models/cashflow-funding.model";
import { CashService } from "./services/cash.service";

@Component({
  selector: "app-cash-pnl",
  templateUrl: "./cash-pnl.component.html",
  styleUrls: ["./cash-pnl.component.scss"],
  animations: [
    trigger("detailExpand", [
      state("collapsed", style({ height: "0px", minHeight: "0" })),
      state("expanded", style({ height: "*" })),
      transition(
        "expanded <=> collapsed",
        animate("225ms cubic-bezier(0.4, 0.0, 0.2, 1)")
      ),
    ]),
  ],
})
export class CashPnlComponent implements OnInit {
  cashsData: MatTableDataSource<Cash>;
  cashDataEmpty = false;
  fundingsData: MatTableDataSource<CashflowFunding>;
  fundingDataEmpty = false;
  cashsDisplayColumns = [
    "DealType",
    "OperationDate",
    "CashFlowDate",
    "CashFlowType",
    "InitialCashFlow",
    "Currency",
    "Folder",
  ];

  fundingsDisplayColumns = [
    "OperationDate",
    "CumulatedFunding",
    "FundingCost",
    "Currency",
    "Folder",
  ];
  criteria = {
    OperationDate: "",
    Folder: [],
    Isin: null,
    PageNumber: 1,
    PageSize: 25,
  };
  isLoadingResults = false;
  expanded = true;
  decimals = 2;
  errors;

  expandedFunding;
  fundingDetails: Cash[] = [];

  folders = [];

  pageSizeOptions = [10, 25, 50, 100];

  constructor(
    private cashService: CashService,
    private sss: SidebarStateService,
    private title: Title,
    private excelService: ExcelService,
    private dialog: MatDialog,
    private folderService: FolderService,
    private snackbarService: MatSnackBar
  ) {
    this.sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - Cash Pnl");
  }

  ngOnInit(): void {
    this.cashsData = new MatTableDataSource<Cash>([]);
    this.fundingsData = new MatTableDataSource<CashflowFunding>([]);
    this.fillLists();
    this.search();
  }

  fillLists(): void {
    this.folderService.getAll().subscribe(
      (res) => {
        this.folders = res;
      },
      (err) => {
        this.folders = [];
      }
    );
  }

  search(): void {
    this.isLoadingResults = true;
    this.fundingDataEmpty = false;
    this.cashDataEmpty = false;
    const searchCriteria = {
      ...this.criteria,
      OperationDate:
        this.criteria.OperationDate !== ""
          ? moment(this.criteria.OperationDate).format("YYYY-MM-DD")
          : null,
    };
    this.cashService.GetCashflows(searchCriteria).subscribe(
      (res) => {
        this.cashsData.data = res.body;
        this.isLoadingResults = false;
        this.cashDataEmpty = false;
        this.cashsLength = Number(res.headers.get("X-Total-Count-Found"));
      },
      (err) => {
        this.cashsData.data = [];
        this.isLoadingResults = false;
        this.cashDataEmpty = true;
      }
    );
    this.cashService.GetFundings(searchCriteria).subscribe(
      (res) => {
        this.fundingsData.data = res.body;
        this.isLoadingResults = false;
        this.fundingDataEmpty = false;
        this.fundingsLength = Number(res.headers.get("X-Total-Count-Found"));
      },
      (err) => {
        this.fundingsData.data = [];
        this.isLoadingResults = false;
        this.fundingDataEmpty = true;
      }
    );
  }

  cashsPageSize = 25;
  cashsLength = 0;

  @ViewChild("CashPaginator") cashPaginator: MatPaginator;

  protected cashPageIndex(): number {
    if (this.cashPaginator.pageIndex != null) {
      return this.cashPaginator.pageIndex + 1;
    }
    return 1;
  }

  getCashs(event?: PageEvent): PageEvent {
    this.isLoadingResults = true;
    if (event != null) {
      this.cashsPageSize = event.pageSize;
    }
    this.cashService
      .GetCashflows({
        ...this.criteria,
        OperationDate:
          this.criteria.OperationDate !== ""
            ? moment(this.criteria.OperationDate).format("YYYY-MM-DD")
            : null,
        PageSize: this.cashsPageSize,
        PageNumber: this.cashPageIndex(),
      })
      .subscribe(
        (res) => {
          this.cashsData.data = res.body;
          this.isLoadingResults = false;
          this.cashDataEmpty = false;
        },
        (err) => {
          this.cashsData.data = [];
          this.isLoadingResults = false;
          this.cashDataEmpty = true;
        }
      );

    return event;
  }

  fundingsPageSize = 25;
  fundingsLength = 0;
  @ViewChild("FundingsPaginator") fundingPaginator: MatPaginator;

  protected fundingPageIndex(): number {
    if (this.fundingPaginator.pageIndex != null) {
      return this.fundingPaginator.pageIndex + 1;
    }
    return 1;
  }
  getFundings(event?: PageEvent): PageEvent {
    this.isLoadingResults = true;
    if (event != null) {
      this.fundingsPageSize = event.pageSize;
    }
    this.cashService
      .GetFundings({
        ...this.criteria,
        OperationDate:
          this.criteria.OperationDate !== ""
            ? moment(this.criteria.OperationDate).format("YYYY-MM-DD")
            : null,
        PageSize: this.fundingsPageSize,
        PageNumber: this.fundingPageIndex(),
      })
      .subscribe(
        (res) => {
          this.fundingsData.data = res.body;
          this.isLoadingResults = false;
          this.fundingDataEmpty = false;
        },
        (err) => {
          this.fundingsData.data = [];
          this.isLoadingResults = false;
          this.cashDataEmpty = true;
        }
      );

    return event;
  }

  getFundingDetails(element: CashflowFunding): void {
    if (this.expandedFunding !== element) {
      this.expandedFunding = element;
      this.isLoadingResults = true;
      this.cashService
        .GetFundingDetails({
          OperationDate: moment(element.OperationDate).format("YYYY-MM-DD"),
          Currency: element.Currency,
          Folder: [element.Folder],
          PageNumber: 1,
          PageSize: 25,
        })
        .subscribe(
          (res) => {
            this.fundingDetails = res.body;
            this.isLoadingResults = false;
          },
          (err) => {
            this.fundingDetails = [];
          }
        );
    } else {
      this.expandedFunding = null;
    }
  }

  exportData(dataSource: MatTableDataSource<any>, filename: string): void {
    if (dataSource.data.length > 0) {
      this.excelService.exportAsExcelFile(
        dataSource.data,
        filename + moment(this.criteria.OperationDate).format("DD-MM-YYYY")
      );
    }
  }

  digitsInfo(): string {
    return `.${this.decimals}-${this.decimals}`;
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export Cash & Fundings",
        project: CONSTS.CASH_PROJECT_NAME,
        FieldGroups: [
          {
            Label: "Cash",
            GroupName: "CashFlowsdisplayNameList",
            SubGroups: [{ Label: "Cash", SubModel: "" }],
          },
          {
            Label: "Funding",
            GroupName: "FundingFieldsNameList",
            SubGroups: [{ Label: "CashFlowFunding", SubModel: "" }],
          },
          {
            Label: "Funding Details",
            GroupName: "FundingDetailsFieldsNameList",
            SubGroups: [{ Label: "Cash", SubModel: "" }],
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
            ...this.criteria,
            OperationDate:
              this.criteria.OperationDate !== ""
                ? moment(this.criteria.OperationDate).format("YYYY-MM-DD")
                : null,
          },
          ...result
        );
        this.cashService.Download(model, "cashpnl.xlsx").subscribe(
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
}
