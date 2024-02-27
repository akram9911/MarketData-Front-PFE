import { Component } from "@angular/core";
import { CurveSearchCriteria } from "../../rates/models/search/curve-criteria.model";
import { IntraDay } from "../../common/models/intraday.model";
import { EndOfDay } from "../../common/models/endofday.model";
import { DEFAULT_PAGE_SIZE } from "src/app/core/common/consts";
import { SidebarStateService } from "src/app/core/services/singelton/sidebar-state.service";
import { Equity } from "../../configuration/models/equity/equity.model";
import { RateService } from "../../rates/services/rate.service";
import { Bond } from "../../configuration/models/bond/bond.model";
import { BondConfigurationService } from "../../configuration/services/bond/bond-configuration.service";
import { PswCRUDComponent } from "src/app/core/ui/components/psw-crud/psw-crud.component";
import { Title } from "@angular/platform-browser";
import { map, startWith, takeUntil } from "rxjs/operators";
import { RateExportService } from "../../rates/services/rate-export.service";
import {
  ExportDialogComponent,
  FIELDSNAMELIST_SUFFIX,
} from "src/app/core/ui/components/export-dialog/export-dialog.component";
import { ActivatedRoute } from "@angular/router";
import { DetailsComponent } from "./dialogs/details/details.component";
import { UntypedFormBuilder, UntypedFormControl, UntypedFormGroup } from "@angular/forms";
import { SNAP_TIME_VALUES } from "../../helpers/consts";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { LegacyPageEvent as PageEvent } from "@angular/material/legacy-paginator";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { CONSTS } from "src/environments/environment.consts";

export const BOND_INTRADAY_COLUMNS = [
  "Ric",
  "MidPrice",
  "TradeDate",
  "MaturityDate",
  "SnapTime",
  "Operations",
];
export const BOND_ENDOFDAY_COLUMNS = [
  "Ric",
  "ClosePrice",
  "TradeDate",
  "MaturityDate",
  "CreatedOn",
  "Operations",
];

@Component({
  selector: "app-bond",
  templateUrl: "./bond.component.html",
  styleUrls: ["./bond.component.scss"],
})
export class BondComponent extends PswCRUDComponent {
  rics: Bond[] = [];

  // search
  criteria: CurveSearchCriteria;

  snapTimeValues = SNAP_TIME_VALUES;
  snapInterval = false;

  searchForm: UntypedFormGroup;
  /*Ric Autocomplete */
  searchRicControl = new UntypedFormControl("");
  filteredRics;

  constructor(
    private _bondService: BondConfigurationService,
    private _rateService: RateService,
    private _rateExportService: RateExportService,
    private _sss: SidebarStateService,
    private dialog: MatDialog,
    private snackBarNotification: MatSnackBar,
    private titleService: Title,
    route: ActivatedRoute,
    private fb: UntypedFormBuilder
  ) {
    super(dialog, _sss, titleService, snackBarNotification, route);
    this.title = "Bonds";
    this.displayedColumns = this.columns = BOND_INTRADAY_COLUMNS;
    this.criteria = new CurveSearchCriteria();
    this.expanded = true;
  }

  ngOnInit() {
    super.ngOnInit();
    this.resetRics();
    this.initSearchForm();
    this.fillLists();
  }

  initSearchForm(): void {
    this.searchForm = this.fb.group({
      ChainRic: [],
      InstrumentTemplate: ["IntraDay"],
      DssSnapTime: [],
      TradeDate: [],
      SnapTime: [],
      SnapDateStart: [],
      SnapDateEnd: [],
      TradeDateStart: [],
      TradeDateEnd: [],
    });
  }

  // Autocomplete filtering method
  private _filterRics(value: string): Bond[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      return this.rics.filter((x) =>
        x.Description.toLowerCase().includes(filterValue)
      );
    } else {
      this.searchForm.patchValue({
        ChainRic: value,
      });
    }
  }
  resetRics() {
    this.searchRicControl.patchValue("");
  }
  // display function for autocomplete label
  displayFn(e: Bond): string | undefined {
    return e.Description;
  }

  fillLists() {
    // depth issues
    this._bondService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.isEmptyResults = false;
          this.isLoadingResults = false;
          this.rics = res;
          this.filteredRics = this.searchRicControl.valueChanges.pipe(
            startWith(""),
            map((value) => this._filterRics(value))
          );
        },
        (err) => {
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
  }

  getCurves(event?: PageEvent) {
    super.applySearchCriteria(event);
    this.criteria = this.transformCriteria();
    this.criteria.pageNo = this.pageIndex();
    this.criteria.pageSize = this.pageSize;
    this.criteria.toggleCriteria(!this.snapInterval);
    this.displayedColumns =
      this.criteria.InstrumentTemplate === "IntraDay"
        ? BOND_INTRADAY_COLUMNS
        : BOND_ENDOFDAY_COLUMNS;

    this._rateService
      .GetFixingsCurves(this.criteria)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (response) => {
          this.isEmptyResults = false;
          this.listData = new MatTableDataSource(
            response.body.sort((i1, i2) => (i1.ID > i2.ID ? 1 : -1))
          );
          this.updateLength(response.headers, this._rateService);
          this.isLoadingResults = false;
        },
        (err) => {
          this.listData.data = [];
          this.isEmptyResults = true;
          this.isLoadingResults = false;
        }
      );
    return event;
  }

  transformCriteria(): CurveSearchCriteria {
    const formValue = { ...this.searchForm.value };
    formValue.ChainRic = Array.isArray(this.searchRicControl.value.Ric)
      ? this.searchRicControl.value.Ric
      : [this.searchRicControl.value.Ric];
    return new CurveSearchCriteria(formValue);
  }

  Export() {
    this.criteria = this.transformCriteria();
    this.criteria.toggleCriteria(!this.snapInterval);
    const fieldsList =
      this.criteria.InstrumentTemplate == "IntraDay"
        ? [{Label : 'IntraDay', SubModel : "Bond" }]
        :  [{Label : 'EndOfDay' ,SubModel : "Bond" }]
    const dialogRef = this.dialog.open(ExportDialogComponent, {
      data: {
        Title: `Export Bonds`,
        project : CONSTS.MARKET_PROJECT_NAME,
        FieldGroups: [
          {
            Label: this.criteria.InstrumentTemplate,
            GroupName: FIELDSNAMELIST_SUFFIX,
            SubGroups: fieldsList,
          },
        ],
      },
      width: "70%",
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result != null) {
        this.downloadLoading = true;
        this._rateExportService
          .GetFixingsCurvesExport(
            this.criteria,
            "Bonds.xlsx",
            result[0][FIELDSNAMELIST_SUFFIX]
          )
          .subscribe(
            (response) => {
              this.downloadLoading = false;
            },
            (err) => {
              this.snackBarNotification.open(err.Message);
            }
          );
        this.downloadLoading = false;
      }
    });
  }

  /**
   * Details Dialog
   * @param element
   */
  Details(element: IntraDay | EndOfDay) {
    super.Dialog(
      {
        element,
        instrumentTemplate: this.criteria.InstrumentTemplate,
      },
      DetailsComponent,
      (result) => {
        //
      },
      "60%",
      "70%"
    );
  }

  /**
   * Audit Dialog
   * @param element
   */
  Audit(element: Equity) {}

  /**
   * Edit Dialog
   * @param element
   */
  Edit(element: Equity) {}

  /**
   * Delete Dialog
   * @param element
   */
  Delete(element: Equity) {}

  /**
   * Add Dialog
   */
  Add() {}
}
