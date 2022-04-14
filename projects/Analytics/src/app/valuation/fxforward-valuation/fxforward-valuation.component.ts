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
import { FxForwardValuationService } from "./services/fxforward-valuation.service";

@Component({
  selector: "app-fxforward-valuation",
  templateUrl: "./fxforward-valuation.component.html",
  styleUrls: ["./fxforward-valuation.component.scss"]
})
export class FxForwardValuationComponent extends PswCRUDComponent {

  fxforwardDealDetails = null;

  constructor(
    private fxforwardValuationService: FxForwardValuationService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "FxForward valuation";
    this.displayedColumns = this.columns = [
      "ExternalID",
      "ValuationDate",
      "Quantity",
      "Price",
      "PriceMAD",
      "Folder"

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
    this.fxforwardValuationService.GetAll().subscribe(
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
   * Get paginated result set.
   * @param event
   */
  getPagedList(event?: PageEvent) {
    this.isLoadingResults = true;
    if (event != null) {
      this.pageSize = event.pageSize;
    }
    this.fxforwardValuationService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this.fxforwardValuationService);
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  // getFxForwardDealValuations(element: any): void {
    // if (this.expandedFxForwardValuation !== element) {
      // this.expandedFxForwardValuation = element;
      // this.isLoadingResults = true;
      // this.fxforwardValuationService.GetById(element.ID).subscribe(
        // (res) => {
          // this.fxforwardDealDetails = res;
          // this.isLoadingResults = false;
        // },
        // (err) => {
          // this.fxforwardDealDetails = null;
        // }
      // );
    // } else {
      // this.expandedFxForwardValuation = null;
    // }
  // }
}
