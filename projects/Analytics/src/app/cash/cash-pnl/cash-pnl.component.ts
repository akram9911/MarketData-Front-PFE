import {
  animate,
  state,
  style,
  transition,
  trigger,
} from "@angular/animations";
import { Component, OnInit } from "@angular/core";
import { MatTableDataSource } from "@angular/material/table";
import { Title } from "@angular/platform-browser";
import { toJSDate } from "@ng-bootstrap/ng-bootstrap/datepicker/ngb-calendar";
import * as moment from "moment";
import { FolderService } from "projects/Deals/src/app/common/basic.service";
import { forkJoin } from "rxjs";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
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
    OperationDate: new Date(),
    Folder: [],
    Isin: "",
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

  constructor(
    private cashService: CashService,
    private sss: SidebarStateService,
    private title: Title,
    private excelService: ExcelService,

    private folderService: FolderService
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
    this.cashService.GetCashflows(this.criteria).subscribe(
      (res) => {
        this.cashsData.data = res.body;
      },
      (err) => {
        this.cashsData.data = [];
        this.isLoadingResults = false;
        this.cashDataEmpty = true;
      }
    );
    this.cashService.GetFundings(this.criteria).subscribe(
      (res) => {
        this.fundingsData.data = res.body;
        this.isLoadingResults = false;
      },
      (err) => {
        this.fundingsData.data = [];
        this.isLoadingResults = false;
        this.fundingDataEmpty = true;
      }
    );
  }

  getFundingDetails(element: CashflowFunding): void {
    if (this.expandedFunding !== element) {
      this.expandedFunding = element;
      this.isLoadingResults = true;
      this.cashService
        .GetFundingDetails({
          OperationDate: element.OperationDate,
          Currency: element.Currency,
          Folder: [element.Folder],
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
}
