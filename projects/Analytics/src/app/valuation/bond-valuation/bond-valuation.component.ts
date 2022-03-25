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
})
export class BondValuationComponent extends PswCRUDComponent {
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
      "ValuationDate",
      "Isin",
      "Accrued",
      "Price",
      "PricePercentBasis",
      "PriceMAD",
      "PricePercentBasisMAD",
      "CurveName",
      "Folder",
      "Quantity",
      "Desk",
      "Operations"
    ];
    this.IsPagedComponent = true;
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
}
