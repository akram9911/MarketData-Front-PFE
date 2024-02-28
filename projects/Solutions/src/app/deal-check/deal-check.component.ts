import { Component, OnInit, ViewChild } from "@angular/core";
import {
  trigger,
  state,
  transition,
  style,
  animate,
} from "@angular/animations";
import { DealCheck } from "./models/dealcheck.model";
import { DealCheckService } from "./services/deal-check.service";
import * as moment from "moment";
import { Title } from "@angular/platform-browser";
import { forkJoin } from "rxjs";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

export class DealDetailUI {
  Title: string;
  Data;
  Columns;
}

@Component({
  selector: "app-deal-check",
  templateUrl: "./deal-check.component.html",
  styleUrls: ["./deal-check.component.scss"],
  animations: [
    trigger("detailExpand", [
      state("collapsed", style({ height: "0px", minHeight: "0" })),
      state("expanded", style({ height: "*" })),
      transition(
        "expanded <=> collapsed",
        animate("225ms cubic-bezier(0.4, 0.0, 0.2, 1)")
      ),
      transition(
        "expanded <=> void",
        animate("225ms cubic-bezier(0.4, 0.0, 0.2, 1)")
      ),
    ]),
  ],
})
export class DealCheckComponent implements OnInit {
  displayedColumns = [
    "Position_ISIN",
    "Position_Date",
    "Position_Quantity",
    "Position_BondName",
    "Position_BondMaturityDate",

    "ToDayBondDeal_Quantity",
    "ToDayBondDeal_ValueDate",

    "CollateralYesterDayRepo_Quantity",
    "CollateralYesterDayRepo_ValueDate",

    "CollateralYesterDayPET_Quantity",
    "CollateralYesterDayPET_ValueDate",

    "TombeesToDayRepo_Quantity",
    "TombeesToDayRepo_ValueDate",

    "TombeesToDayPET_Quantity",
    "TombeesToDayPET_ValueDate",

    "AlleesToDayRepo_Quantity",
    "AlleesToDayRepo_ValueDate",

    "AlleesToDayPET_Quantity",
    "AlleesToDayPET_ValueDate",
    "GlobalPosition",
  ];

  data: DealCheck[] = [];
  expandedElement: any | null;
  expandedElementFlag = false;

  // Filter accordion flag
  expanded = true;
  selectedTabIndex = 0;

  detailsData: any[] = [];
  detailsColumnsToDisplay = [];
  detailsTitle = "";

  collapsedDetails: DealDetailUI[] = [];

  selectedDate: Date = new Date();
  dealsPending = true;

  isEmptyResults = false;

  datasource: MatTableDataSource<DealCheck> = new MatTableDataSource([]);
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(
    private _dealcheckservice: DealCheckService,
    private _titleService: Title,
    private _sss: SidebarStateService
  ) {}

  ngOnInit() {
    this._sss.setIsNavDisabled(true);
    this._titleService.setTitle("CDG Capital - Deal Checker");
    this._dealcheckservice
      .getAll(moment(this.selectedDate).format("YYYYMMDD"), this.dealsPending)
      .subscribe((res) => {
        this.data = res;
        this.isEmptyResults = this.data.length <= 0;
        this.data.forEach((x) => {
          if (x.TombeesToDayPET) {
            x.TombeesToDayPET.Quantity = -x.TombeesToDayPET.Quantity;
          }
          if (x.TombeesToDayRepo) {
            x.TombeesToDayRepo.Quantity = -x.TombeesToDayRepo.Quantity;
          }
        });
        this.datasource = new MatTableDataSource(
          this.data.sort((a, b) =>
            a.GlobalPosition < b.GlobalPosition ? -1 : 1
          )

          // .map(x => (x.GlobalPosition < 0 ? x : null))
          // .filter(x => x != null)
        );
        this.datasource.sort = this.sort;
        this.datasource.sortingDataAccessor = this.sortAccessor;
      });
  }

  sortAccessor = (item, prop) => {
    switch (prop) {
      case "Position_ISIN":
        return item.Position != null ? item.Position.ISIN : null;
      case "Position_Date":
        return item.Position != null ? item.Position.Date : null;
      case "Position_Quantity":
        return item.Position != null ? item.Position.Quantity : null;
      case "Position_BondName":
        return item.Position != null ? item.Position.BondName : null;
      case "Position_BondMaturityDate":
        return item.Position != null ? item.Position.BondMaturityDate : null;
      case "ToDayBondDeal_Quantity":
        return item.ToDayBondDeal != null ? item.ToDayBondDeal.Quantity : null;
      case "ToDayBondDeal_ValueDate":
        return item.ToDayBondDeal != null ? item.ToDayBondDeal.ValueDate : null;
      case "CollateralYesterDayRepo_Quantity":
        return item.CollateralYesterDayRepo != null
          ? item.CollateralYesterDayRepo.Quantity
          : null;
      case "CollateralYesterDayRepo_ValueDate":
        return item.CollateralYesterDayRepo != null
          ? item.CollateralYesterDayRepo.ValueDate
          : null;
      case "CollateralYesterDayPET_Quantity":
        return item.CollateralYesterDayPET != null
          ? item.CollateralYesterDayPET.Quantity
          : null;
      case "CollateralYesterDayPET_ValueDate":
        return item.CollateralYesterDayPET != null
          ? item.CollateralYesterDayPET.ValueDate
          : null;
      case "TombeesToDayRepo_Quantity":
        return item.TombeesToDayRepo != null
          ? item.TombeesToDayRepo.Quantity
          : null;
      case "TombeesToDayRepo_ValueDate":
        return item.TombeesToDayRepo != null
          ? item.TombeesToDayRepo.ValueDate
          : null;
      case "TombeesToDayPET_Quantity":
        return item.TombeesToDayPET != null
          ? item.TombeesToDayPET.Quantity
          : null;
      case "TombeesToDayPET_ValueDate":
        return item.TombeesToDayPET != null
          ? item.TombeesToDayPET.ValueDate
          : null;
      case "AlleesToDayRepo_Quantity":
        return item.AlleesToDayRepo != null
          ? item.AlleesToDayRepo.Quantity
          : null;
      case "AlleesToDayRepo_ValueDate":
        return item.AlleesToDayRepo != null
          ? item.AlleesToDayRepo.ValueDate
          : null;
      case "AlleesToDayPET_Quantity":
        return item.AlleesToDayPET != null
          ? item.AlleesToDayPET.Quantity
          : null;
      case "AlleesToDayPET_ValueDate":
        return item.AlleesToDayPET != null
          ? item.AlleesToDayPET.ValueDate
          : null;
      default:
        return item[prop];
    }
  }

  applyFilter(v) {
    this.selectedDate = v;
    console.log(this.dealsPending);
    this._dealcheckservice
      .getAll(moment(this.selectedDate).format("YYYYMMDD"), this.dealsPending)
      .subscribe((res) => {
        this.data = res;
        this.data.forEach((x) => {
          if (x.TombeesToDayPET) {
            x.TombeesToDayPET.Quantity = -x.TombeesToDayPET.Quantity;
          }
          if (x.TombeesToDayRepo) {
            x.TombeesToDayRepo.Quantity = -x.TombeesToDayRepo.Quantity;
          }
        });
        this.datasource = new MatTableDataSource(
          this.data.sort((a, b) =>
            a.GlobalPosition < b.GlobalPosition ? -1 : 1
          )
        );
        this.datasource.sort = this.sort;
        this.datasource.sortingDataAccessor = this.sortAccessor;
      });
  }

  collapseLine(area: string, row: DealCheck) {
    this.collapsedDetails = [];
    switch (area) {
      case "yesterday-repo":
        if (row.CollateralYesterDayRepo) {
          this._dealcheckservice
            .getYesterDayPositionRepo(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.CollateralYesterDayRepo.BondID
            )
            .subscribe((res) => {
              this.collapsedDetails.push({
                Title: "Position Collateral J-1 Repo",
                Data: res,
                Columns: [
                  "ISIN",
                  "Quantity",
                  "DealType",
                  "TradeDate",
                  "ValueDate",
                  "MaturityDate",
                  "Folder",
                  "DealStatus",
                ],
              });
              console.log("HERE");
              this.expandedElement = this.expandedElement === row ? null : row;
              console.log(this.expandedElement);
            });
        }
        break;
      case "yesterday-pet":
        if (row.CollateralYesterDayPET) {
          this._dealcheckservice
            .getYesterDayPositionPET(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.CollateralYesterDayPET.BondID
            )
            .subscribe((res) => {
              this.collapsedDetails.push({
                Title: "Position J-1 P/E Titres",
                Data: res,
                Columns: [
                  "ISIN",
                  "Quantity",
                  "DealType",
                  "TradeDate",
                  "ValueDate",
                  "MaturityDate",
                  "Folder",
                  "DealStatus",
                ],
              });
              this.expandedElement = this.expandedElement === row ? null : row;
            });
        }
        break;
      case "tombees-repo":
        if (row.TombeesToDayRepo) {
          this._dealcheckservice
            .getTombeesToDayRepo(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.TombeesToDayRepo.BondID
            )
            .subscribe((res) => {
              this.collapsedDetails.push({
                Title: "TOMBÉES DU JOUR REPO",
                Data: res,
                Columns: [
                  "ISIN",
                  "Quantity",
                  "DealType",
                  "TradeDate",
                  "ValueDate",
                  "MaturityDate",
                  "Folder",
                  "DealStatus",
                ],
              });
              this.expandedElement = this.expandedElement === row ? null : row;
            });
        }
        break;
      case "tombees-pet":
        if (row.TombeesToDayPET) {
          this._dealcheckservice
            .getTombeesToDayPET(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.TombeesToDayPET.BondID
            )
            .subscribe((res) => {
              this.collapsedDetails.push({
                Title: "TOMBÉES DU JOUR P/E Titres",
                Data: res,
                Columns: [
                  "ISIN",
                  "Quantity",
                  "DealType",
                  "TradeDate",
                  "ValueDate",
                  "MaturityDate",
                  "Folder",
                  "DealStatus",
                ],
              });
              this.expandedElement = this.expandedElement === row ? null : row;
            });
        }
        break;
      case "allees-repo":
        if (row.AlleesToDayRepo) {
          this._dealcheckservice
            .getAllerToDayRepo(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.AlleesToDayRepo.BondID
            )
            .subscribe((res) => {
              this.collapsedDetails.push({
                Title: "OPÉRATIONS DU JOUR REPO",
                Data: res,
                Columns: [
                  "ISIN",
                  "Quantity",
                  "DealType",
                  "TradeDate",
                  "ValueDate",
                  "MaturityDate",
                  "Folder",
                  "DealStatus",
                ],
              });
              this.expandedElement = this.expandedElement === row ? null : row;
            });
        }
        break;
      case "allees-pet":
        if (row.AlleesToDayPET) {
          this._dealcheckservice
            .getAllerToDayPET(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.AlleesToDayPET.BondID
            )
            .subscribe((res) => {
              this.collapsedDetails.push({
                Title: "OPÉRATIONS DU JOUR P/E Titres",
                Data: res,
                Columns: [
                  "ISIN",
                  "Quantity",
                  "DealType",
                  "TradeDate",
                  "ValueDate",
                  "MaturityDate",
                  "Folder",
                  "DealStatus",
                ],
              });
              this.expandedElement = this.expandedElement === row ? null : row;
            });
        }
        break;
      case "bonddeal":
        if (row.ToDayBondDeal) {
          this._dealcheckservice
            .getBondDeal(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.ToDayBondDeal.BondID
            )
            .subscribe((res) => {
              this.collapsedDetails.push({
                Title: "Deals du jour",
                Data: res,
                Columns: [
                  "ISIN",
                  "Quantity",
                  "DealType",
                  "TradeDate",
                  "ValueDate",
                  "Folder",
                  "DealStatus",
                ],
              });
              this.expandedElement = this.expandedElement === row ? null : row;
            });
        }
        break;
      case "position":
        if (row.Position) {
          this._dealcheckservice
            .getPosition(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.Position.ISIN
            )
            .subscribe((res) => {
              this.collapsedDetails.push({
                Title: "Position J-1",
                Data: res,
                Columns: ["ISIN", "Quantity", "Folder"],
              });
              this.expandedElement = this.expandedElement === row ? null : row;
            });
        }
      case "future_value":
        if (row.HasFutureDeals) {
          forkJoin(
            this._dealcheckservice.getFutureBondDeal(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.BondID,
              this.dealsPending
            ),
            this._dealcheckservice.getFutureAllerToDayPET(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.BondID,
              this.dealsPending
            ),
            this._dealcheckservice.getFutureAllerToDayRepo(
              moment(this.selectedDate).format("YYYYMMDD"),
              row.BondID,
              this.dealsPending
            )
          ).subscribe(([bondeals, alleePET, alleeRepo]) => {
            if (bondeals.length > 0) {
              this.collapsedDetails.push({
                Title: "Prochains Deals",
                Data: bondeals,
                Columns: [
                  "ISIN",
                  "Quantity",
                  "DealType",
                  "ValueDate",
                  "Folder",
                  "DealStatus",
                ],
              });
            }

            if (alleePET.length > 0) {
              this.collapsedDetails.push({
                Title: "prochaines OPÉRATIONS P/E Titres",
                Data: alleePET,
                Columns: [
                  "ISIN",
                  "Quantity",
                  "DealType",
                  "ValueDate",
                  "MaturityDate",
                  "Folder",
                  "DealStatus",
                ],
              });
            }

            if (alleeRepo.length > 0) {
              this.collapsedDetails.push({
                Title: "prochaines OPÉRATIONS Repo",
                Data: alleeRepo,
                Columns: [
                  "ISIN",
                  "Quantity",
                  "DealType",
                  "ValueDate",
                  "MaturityDate",
                  "Folder",
                  "DealStatus",
                ],
              });
            }

            this.expandedElement = this.expandedElement === row ? null : row;
          });
        }
        break;
    }
  }

  isDate(e) {
    return moment(e, "YYYY-MM-DDTHH:mm:ss", true).isValid();
  }

  spacelize(str: string) {
    return str.replace(/([A-Z]+)/g, " $1");
  }
}
