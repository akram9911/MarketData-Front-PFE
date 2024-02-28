import {
  animate,
  state,
  style,
  transition,
  trigger,
} from "@angular/animations";
import { Component, OnInit } from "@angular/core";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { Title } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";
import * as moment from "moment";
import { FolderService } from "projects/Deals/src/app/common/basic.service";
import { takeUntil } from "rxjs/operators";
import { ExcelService } from "src/app/core/services/excel.service";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { ExportDialogComponent } from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { CONSTS } from "src/environments/environment.consts";
import { FxForwardValuationService } from "./services/fxforward-valuation.service";

@Component({
  selector: "app-fxforward-valuation",
  templateUrl: "./fxforward-valuation.component.html",
  styleUrls: ["./fxforward-valuation.component.scss"],
})
export class FxForwardValuationComponent extends PswCRUDComponent {
  fxforwardDealDetails = null;
  folders = [];
  searchCriteria = {
    Folder: [],
    ExternalID: 0,
    ValuationDate: "",
  };

  constructor(
    private fxforwardValuationService: FxForwardValuationService,
    private dialog: MatDialog,
    private _sss: SidebarStateService,
    private _title: Title,
    private snackbarService: MatSnackBar,
    route: ActivatedRoute,
    private folderService: FolderService,
    private excelService: ExcelService
  ) {
    super(dialog, _sss, _title, snackbarService, route);
    this.title = "FxSpot & FxForward valuation";
    this.displayedColumns = this.columns = [
      "ExternalID",
      "ValuationDate",
      "Price",
      "PriceMAD",
      "Folder",
    ];

    this.IsPagedComponent = true;
    this.SEARCH_CONTRAINT = () => {
      return (
        this.searchCriteria.ExternalID !== 0 ||
        this.searchCriteria.Folder.length > 0 ||
        this.searchCriteria.ValuationDate !== ""
      );
    };
  }

  ngOnInit(): void {
    super.ngOnInit();
    this.fillLists();
    this.getPagedList(null);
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

  applySearchCriteria(event?: PageEvent, firstCallIndex?: any): void {
    if (this.searchCriteria) {
      super.applySearchCriteria(event, firstCallIndex);
      this.isLoadingResults = true;
      if (event != null) {
        this.pageSize = event.pageSize;
      }
      this.fxforwardValuationService
        .Search(
          {
            ...this.searchCriteria,
            ValuationDate: this.searchCriteria.ValuationDate
              ? moment(this.searchCriteria.ValuationDate).format("YYYY-MM-DD")
              : null,
          },
          firstCallIndex || this.pageIndex(),
          this.pageSize
        )
        .subscribe(
          (res) => {
            this.listData.data = res.body;
            this.updateLength(res.headers, this.fxforwardValuationService);
            this.isLoadingResults = false;
            this.isEmptyResults = false;
          },
          (err) => {
            this.listData.data = [];
            this.isEmptyResults = true;
            this.isLoadingResults = false;
          }
        );
    }
  }

  Export() {
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: "Export FxForward Valuations",
        project: CONSTS.CASH_PROJECT_NAME,
        FieldGroups: [
          {
            Label: "FxForward Valuation",
            GroupName: "FieldsNameList",
            SubGroups: [{ Label: "FxForwardValuation" , SubModel :""}],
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
            ...this.searchCriteria,
            ValuationDate: this.searchCriteria.ValuationDate
              ? moment(this.searchCriteria.ValuationDate).format("YYYY-MM-DD")
              : null,
          },
          ...result
        );
        this.fxforwardValuationService
          .Download(model, "FxForwardValuations.xlsx")
          .subscribe(
            (response) => {
              this.isLoadingResults = false;
            },
            (err) => {
              this.snackbarService.open(err.Message);
            }
          );
      }
    });
  }
}
