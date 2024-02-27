import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import {
  MatLegacyDialog as MatDialog,
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
} from "@angular/material/legacy-dialog";
import { CurveTypeMap } from "src/app/business-modules/market-data/common/enums.enum";
import { forkJoin, Observable } from "rxjs";
import { map, startWith } from "rxjs/operators";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  Curve,
  CurveConfigCountryMap,
  CurveConfigCurrency,
  CurveConfigCurrencyMap,
  CurveConfigTenorMap,
} from "../../../../common/enums";
import { CurveResult } from "../../../../components/curve-type-config/models/curve-result.model";
import { CurveResultService } from "../../../../components/curve-type-config/services/curve-result.service";
import { FxforwardSpreadComponent } from "../../../../dialogs/fxforward-spread/fxforward-spread.component";
import { SwapCurveResultService } from "./services/swap-curve-result.service";

@Component({
  selector: "app-update-swap-curve",
  templateUrl: "./update-swap-curve.component.html",
  styleUrls: ["./update-swap-curve.component.scss"],
})
export class UpdateSwapCurveComponent implements OnInit {
  updateForm: UntypedFormGroup;
  curves = Curve;
  currencies = CurveConfigCurrency;

  curveTypeMap = CurveTypeMap;
  countriesMap = CurveConfigCountryMap;
  currenciesMap = CurveConfigCurrencyMap;
  tenorsMap = CurveConfigTenorMap;

  allCurveTypes = [];
  curveTypes = [];
  instrumentConfigs = [];
  errors;

  fixingSelection = false;
  fixingsLoading = false;

  //search curve results
  filteredDiscountingCurves: Observable<CurveResult[]>[] = [];
  filteredProjectionCurves: Observable<CurveResult[]>[] = [];

  constructor(
    public dialogRef: MatDialogRef<UpdateSwapCurveComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private swapCurveService: SwapCurveResultService,
    private curveResultService: CurveResultService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      ID: this.data?.element?.ID || 0,
      DiscountingResults: this.fb.array([]),
      ProjectionResults: this.fb.array([]),
      SpecificSwapSpreads: this.fb.array([]),
    });

    if (this.data.CurveConfigurationType === "Folder") {
      if (this.data.element !== null) {
        this.data.element?.ProjectionResults.map((fixing) => {
          this.AddFixing(fixing);
        });

        this.data.element?.DiscountingResults.map((x) => {
          this.AddDiscountItem(x);
        });
        this.fixingsLoading = false;
        this.fixingSelection = true;
      } else {
        this.chargeFixings();
      }
    } else {
      // Deals ids specific configuration
      this.AddDiscountItem({
        DiscountingCurveID: this.data?.element?.DiscountingCurveID,
        DiscountingCurve: this.data?.element?.DiscountingCurve,
        SwapSpreads: [],
      });

      if (this.data?.element !== null) {
        this.data.element?.ProjectionResults.map((fixing) => {
          this.AddFixing(fixing);
        });
        this.data.element?.SpecificSwapSpreads.map((spread) => {
          this.SpecificSwapSpreads.push(
            this.fb.group({
              ID: spread?.ID,
              SpecificSwapCurveResultID: this.data?.element?.ID,
              Tenor: [{ value: spread?.Tenor, disabled: true }],
              Spread: [spread?.Spread, [Validators.required]],
            })
          );
        });
        this.fixingSelection = true;
        this.fixingsLoading = false;
      } else {
        this.chargeFixings();
        this.loadDealsSpreads();
      }
    }
  }

  get ProjectionCurve(): UntypedFormArray {
    return this.updateForm.get("ProjectionResults") as UntypedFormArray;
  }
  get DiscountCurve(): UntypedFormArray {
    return this.updateForm.get("DiscountingResults") as UntypedFormArray;
  }
  get SpecificSwapSpreads(): UntypedFormArray {
    return this.updateForm.get("SpecificSwapSpreads") as UntypedFormArray;
  }

  fillLists(): void {
    this.curveResultService.GetAll().subscribe(
      (res) => {
        this.allCurveTypes = res;
        this.curveTypes = res;
      },
      (err) => (this.curveTypes = [])
    );
  }

  private _filterCurves(value: string): CurveResult[] {
    if (typeof value == "string") {
      const filterValue = value.toLowerCase();
      return this.curveTypes.filter((x) =>
        x.Name.toLowerCase().includes(filterValue)
      );
    }
  }
  displayFn(e: CurveResult): string | undefined {
    return e.Name;
  }

  resetDiscountingCurves(idx) {
    this.updateForm
      .get(`DiscountingResults.${idx}._searchDiscountingCurve`)
      .patchValue("");
  }
  resetProjectionCurves(idx) {
    this.updateForm
      .get(`ProjectionResults.${idx}._searchProjectionCurve`)
      .patchValue("");
  }

  selectDiscountCurve(idx, event) {
    const { value } = event.option;
    if (
      this.DiscountCurve.at(idx).get("DiscountingCurveID").value !== value.ID
    ) {
      this.DiscountCurve.at(idx).patchValue({
        DiscountingCurveID: value.ID,
      });

      if (this.data.CurveConfigurationType === "Folder") {
        this.reloadSpreads(value, idx);
      } else {
        this.loadDealsSpreads();
      }
    }
  }
  selectProjectionCurve(idx, event) {
    this.ProjectionCurve.at(idx).patchValue({
      ProjectionCurveID: event.option.value.ID,
    });
  }

  chargeFixings(): void {
    this.ProjectionCurve.clear();
    this.fixingsLoading = true;
    if (this.data.CurveConfigurationType === "DealsIds") {
      const dealIds = this.data.deals.map((x) => x.ExternalID);
      this.swapCurveService.getFixingsByDealIds(dealIds).subscribe((res) => {
        res.map((fixing) => {
          this.AddFixing({ Fixing: fixing, ProjectionCurveID: null });
        });
        this.fixingSelection = true;
        this.fixingsLoading = false;
      });
    } else {
      const obs: Observable<any>[] = [];
      this.data.folders.map((folder) => {
        obs.push(this.swapCurveService.getFixingsByFolder(folder));
      });

      forkJoin(obs).subscribe((res) => {
        //flatten res

        const fixings = res.reduce((p: any[], c: any[]) => {
          return p.concat(c.filter((x) => p.indexOf(x) < 0));
        }, []);

        if (fixings.length > 0) {
          this.fixingSelection = true;
          this.fixingsLoading = false;
          fixings.map((f) => {
            this.AddFixing({
              ID: null,
              Fixing: f,
              ProjectionCurveID: null,
            });
          });
        } else {
          this.fixingsLoading = false;
        }
      });
    }
  }

  reloadSpreads(curve: CurveResult, idx) {
    const spreadsArray = this.updateForm.get(
      `DiscountingResults.${idx}.SwapSpreads`
    ) as UntypedFormArray;

    spreadsArray.clear();
    curve.Tenors.map((t) => {
      spreadsArray.push(
        this.fb.group({
          Tenor: [{ value: t.Name, disabled: true }],
          Spread: [, [Validators.required]],
        })
      );
    });
  }

  loadSpreads(curveResultId, configItemId): void {
    const spreadsArray = this.updateForm.get(
      `DiscountingResults.${configItemId}.SwapSpreads`
    ) as UntypedFormArray;

    this.dialog
      .open(FxforwardSpreadComponent, {
        data: {
          spreads: spreadsArray.getRawValue(),
          curveResultId,
          source: "SwapDeal",
        },
        height: "80%",
        disableClose: true,
      })
      .afterClosed()
      .subscribe((spreadsResult) => {
        if (spreadsResult.status === DialogResponseStatus.Success) {
          spreadsArray.clear();
          spreadsResult.data.map((x) => {
            spreadsArray.push(
              this.fb.group({
                Tenor: [{ value: x.Tenor, disabled: true }],
                Spread: [x.Spread, [Validators.required]],
              })
            );
          });
        }
      });
  }

  loadDealsSpreads() {
    if (this.DiscountCurve.at(0).value.DiscountingCurveID != null) {
      this.SpecificSwapSpreads.clear();
      this.curveResultService
        .GetById(this.DiscountCurve.at(0).value.DiscountingCurveID)
        .subscribe((res) => {
          res.Tenors.map((t) => {
            this.SpecificSwapSpreads.push(
              this.fb.group({
                Tenor: [{ value: t.Name, disabled: true }],
                Spread: [0, [Validators.required]],
                ID: 0,
                SpecificSwapCurveResultID: this.data?.element?.ID || 0,
              })
            );
          });
        });
    }
  }

  AddFixing(item) {
    const projectionItem = this.fb.group({
      ID: item.ID || 0,
      SwapCurveResultID: this.data?.element?.ID || 0,
      SpecificSwapCurveResultID: this.data?.element?.ID || 0,
      Fixing: { value: item.Fixing || null, disabled: true },
      ProjectionCurveID: item.ProjectionCurveID || 0,
      _searchProjectionCurve: [""],
    });
    projectionItem.get("_searchProjectionCurve").setValue({
      Name: item?.ProjectionCurve?.Name || "",
    });
    this.filteredProjectionCurves.push(
      projectionItem.get("_searchProjectionCurve").valueChanges.pipe(
        startWith(""),
        map((value) => this._filterCurves(value))
      )
    );
    this.ProjectionCurve.push(projectionItem);
  }

  AddDiscountItem(element) {
    const discountItem = this.fb.group({
      ID: element?.ID || 0,
      SwapCurveResultID: this.data?.element?.ID || 0,
      Currency: [element?.Currency],
      DiscountingCurveID: [element?.DiscountingCurveID],
      SwapSpreads:
        element !== null
          ? this.fb.array(
              element?.SwapSpreads.map((s) => {
                return this.fb.group({
                  ID: s?.ID || 0,
                  SwapDiscountingResultID: element?.ID || 0,
                  Tenor: [{ value: s.Tenor, disabled: true }],
                  Spread: [s.Spread || 0, [Validators.required]],
                });
              })
            )
          : this.fb.array([]),
      _searchDiscountingCurve: [""],
    });

    discountItem.get("_searchDiscountingCurve").setValue({
      Name: element?.DiscountingCurve?.Name || "",
    });
    this.filteredDiscountingCurves.push(
      discountItem.get("_searchDiscountingCurve").valueChanges.pipe(
        startWith(""),
        map((value) => this._filterCurves(value))
      )
    );
    this.DiscountCurve.push(discountItem);
  }

  deleteDiscountCurve(idx) {
    this.DiscountCurve.removeAt(idx);
  }

  submitToWizard(): void {
    const rawFormValue = this.updateForm?.getRawValue();
    this.dialogRef.close({
      status: DialogResponseStatus.Success,
      data:
        this.data?.CurveConfigurationType === "Folder"
          ? {
              ID: rawFormValue.ID,
              ProjectionResults: rawFormValue.ProjectionResults,
              DiscountingResults: rawFormValue.DiscountingResults,
            }
          : {
              ID: this.updateForm.value?.ID,
              DiscountingCurveID:
                this.DiscountCurve.at(0).value.DiscountingCurveID,
              ProjectionResults: this.ProjectionCurve.getRawValue(),
              SpecificSwapSpreads: this.SpecificSwapSpreads.getRawValue(),
            },
    });
  }

  onNoClick(): void {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }
}
