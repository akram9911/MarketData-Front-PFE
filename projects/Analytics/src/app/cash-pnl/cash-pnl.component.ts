import { Component, OnInit } from "@angular/core";
import { MatTableDataSource } from "@angular/material/table";
import { Title } from "@angular/platform-browser";
import * as moment from "moment";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Cash } from "./models/cash.model";
import { CashService } from "./services/cash.service";

@Component({
  selector: "app-cash-pnl",
  templateUrl: "./cash-pnl.component.html",
  styleUrls: ["./cash-pnl.component.scss"],
})
export class CashPnlComponent implements OnInit {
  cashsData: MatTableDataSource<Cash>;
  displayColumns = [
    "DealId",
    "DealType",
    "OperationDate",
    "CashFlowDate",
    "CashFlowType",
    "InitialCashFlow",
    "CumulatedFunding",
    "FundingCost",
    "Currency",
    "Folder",
  ];
  criteria = {
    operationDate: moment().subtract(1, "days"),
  };
  isLoadingResults = false;
  expanded = true;
  errors;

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
  }

  getByOperationDate(): void {
    this.isLoadingResults = true;
    this.cashService.GetByOperationDate(this.criteria.operationDate).subscribe(
      (res) => {
        this.cashsData.data = res;
        this.isLoadingResults = false;
      },
      (err) => {
        this.errors = err;
        this.isLoadingResults = false;
      }
    );
  }
}
