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
import { forkJoin } from "rxjs";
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
  fundingsData: MatTableDataSource<CashflowFunding>;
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
    operationDate: moment("20-09-2020", "DD-MM-YYYY").toDate(),
  };
  isLoadingResults = false;
  expanded = true;
  errors;

  expandedFunding;
  fundingDetails: Cash[] = [];

  constructor(
    private cashService: CashService,
    private sss: SidebarStateService,
    private title: Title
  ) {
    this.sss.setIsNavDisabled(false);
    this.title.setTitle("CDG Capital - Cash Pnl");
  }

  ngOnInit(): void {
    this.cashsData = new MatTableDataSource<Cash>([]);
    this.fundingsData = new MatTableDataSource<CashflowFunding>([]);
    this.getByOperationDate();
  }

  getByOperationDate(): void {
    this.isLoadingResults = true;
    this.cashService.GetCashflows(this.criteria.operationDate).subscribe(
      (res) => {
        this.cashsData.data = res;
      },
      (err) => {
        this.cashsData.data = [];
        this.isLoadingResults = false;
      }
    );
    this.cashService.GetFundings(this.criteria.operationDate).subscribe(
      (res) => {
        this.fundingsData.data = res;
        this.isLoadingResults = false;
      },
      (err) => {
        this.fundingsData.data = [];
        this.isLoadingResults = false;
      }
    );
  }

  getFundingDetails(element: CashflowFunding): void {
    if (this.expandedFunding !== element) {
      this.expandedFunding = element;
      this.isLoadingResults = true;
      this.cashService
        .GetFundingsDetails(
          element.OperationDate,
          element.Currency,
          element.Folder
        )
        .subscribe(
          (res) => {
            this.fundingDetails = res;
            this.isLoadingResults = false;
          },
          (err) => {
            this.fundingDetails = [];
          }
        );
    }
  }
}
