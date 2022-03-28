import {
  animate,
  state,
  style,
  transition,
  trigger,
} from "@angular/animations";
import { Component, OnInit } from "@angular/core";
import { MatDialog } from "@angular/material/dialog";
import { PageEvent } from "@angular/material/paginator";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatTableDataSource } from "@angular/material/table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import { takeUntil } from "rxjs/operators";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { BondValuationService } from "./services/bond-valuation.service";

@Component({
  selector: "app-bond-valuation",
  templateUrl: "./bond-valuation.component.html",
  styleUrls: ["./bond-valuation.component.scss"],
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
export class BondValuationComponent extends PswCRUDComponent {
  expandedBondValuation = false;
  bondDealDetails = null;

  constructor(
    private bondValuationService: BondValuationService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Bond valuation";
    this.displayedColumns = this.columns = [
      "Isin",
      "ValuationDate",
      "Quantity",
      "Price",
      "PriceMAD",
      "CurveName",
      "Folder",
      "Desk",
    ];
    this.IsPagedComponent = true;
    this.SEARCH_CONTRAINT = () => {}
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.getPagedList(null);
  }

  getAll(): void {
    super.getAll();
    this.bondValuationService.GetAll().subscribe(
      (res) => {
        this.listData = new MatTableDataSource(res);
        this.isLoadingResults = false;
        this.isEmptyResults = false;
      },
      (err) => {
        this.isLoadingResults = false;
        this.isEmptyResults = true;
      }
    );
  }

  /**
   * Get paginated result set of BAM Curve.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this.bondValuationService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this.bondValuationService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  getBondDealValuations(element: any): void {
    if (this.expandedBondValuation !== element) {
      this.expandedBondValuation = element;
      this.isLoadingResults = true;
      this.bondValuationService.GetById(element.ID).subscribe(
        (res) => {
          this.bondDealDetails = res;
          this.isLoadingResults = false;
        },
        (err) => {
          this.bondDealDetails = null;
        }
      );
    } else {
      this.expandedBondValuation = null;
    }
  }
}
