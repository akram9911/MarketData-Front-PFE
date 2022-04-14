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
import { SwapValuationService } from "./services/swap-valuation.service";

@Component({
  selector: "app-swap-valuation",
  templateUrl: "./swap-valuation.component.html",
  styleUrls: ["./swap-valuation.component.scss"]
})
export class SwapValuationComponent extends PswCRUDComponent {

  swapDealDetails = null;

  constructor(
    private swapValuationService: SwapValuationService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "Swap valuation";
    this.displayedColumns = this.columns = [
      "ExternalID",
      "ValuationDate",      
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
    this.swapValuationService.GetAll().subscribe(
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
    this.swapValuationService
      .GetPagedList(this.pageIndex(), this.pageSize)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData.data = response.body;
          this.isLoadingResults = false;
          this.updateLength(response.headers, this.swapValuationService);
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
