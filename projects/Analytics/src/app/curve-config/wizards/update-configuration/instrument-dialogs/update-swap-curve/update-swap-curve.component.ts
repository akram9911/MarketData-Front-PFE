import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { CurveTypeMap } from "projects/MarketData/src/app/common/enums.enum";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { forkJoin, Observable } from "rxjs";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  Curve,
  CurveConfigCountry,
  CurveConfigCountryMap,
  CurveConfigCurrency,
  CurveConfigCurrencyMap,
  CurveConfigTenor,
  CurveConfigTenorMap,
  CurveMap,
  CurveType,
} from "../../../../common/enums";
import { CurveResult } from "../../../../components/curve-type-config/models/curve-result.model";
import { CurveResultService } from "../../../../components/curve-type-config/services/curve-result.service";
import {
  Instrument,
  InstrumentMap,
} from "../../../../components/instrument-configuration/models/instrument-configuration.model";
import { InstrumentConfigurationService } from "../../../../components/instrument-configuration/services/instrument-configuration.service";
import { SwapCurveResult } from "../../../../components/swap-curve-type/models/swap-curve-result.model";
import { SwapCurveResultService } from "../../../../components/swap-curve-type/services/swap-curve-result.service";
import { SwapFixingService } from "../../../../components/swap-curve-type/services/swap-fixing.service";

@Component({
  selector: "app-update-swap-curve",
  templateUrl: "./update-swap-curve.component.html",
  styleUrls: ["./update-swap-curve.component.scss"],
})
export class UpdateSwapCurveComponent implements OnInit {
  updateForm: FormGroup;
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

  constructor(
    public dialogRef: MatDialogRef<UpdateSwapCurveComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private swapCurveService: SwapCurveResultService,
    private curveTypeService: CurveResultService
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
      this.DiscountCurve.push(
        this.fb.group({
          DiscountingCurveID: this.data?.element?.DiscountingCurveID,
        })
      );

      this.DiscountCurve.at(0).valueChanges.subscribe((res) => {
        this.loadDealsSpreads();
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

  get ProjectionCurve(): FormArray {
    return this.updateForm.get("ProjectionResults") as FormArray;
  }
  get DiscountCurve(): FormArray {
    return this.updateForm.get("DiscountingResults") as FormArray;
  }
  get SpecificSwapSpreads(): FormArray {
    return this.updateForm.get("SpecificSwapSpreads") as FormArray;
  }

  fillLists(): void {
    this.curveTypeService.GetAll().subscribe(
      (res) => {
        this.allCurveTypes = res;
        this.curveTypes = res;
      },
      (err) => (this.curveTypes = [])
    );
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

  loadSpreads(curveResultId, configItemId): void {
    const spreadsArray = this.updateForm.get(
      `DiscountingResults.${configItemId}.SwapSpreads`
    ) as FormArray;
    spreadsArray.clear();
    this.curveTypeService.GetById(curveResultId).subscribe((res) => {
      res.Tenors.map((t) => {
        spreadsArray.push(
          this.fb.group({
            Tenor: [{ value: t.Name, disabled: true }],
            Spread: [, [Validators.required]],
          })
        );
      });
    });
  }

  loadDealsSpreads() {
    if (this.DiscountCurve.at(0).value.DiscountingCurveID != null) {
      this.SpecificSwapSpreads.clear();
      this.curveTypeService
        .GetById(this.DiscountCurve.at(0).value.DiscountingCurveID)
        .subscribe((res) => {
          res.Tenors.map((t) => {
            this.SpecificSwapSpreads.push(
              this.fb.group({
                Tenor: [{ value: t.Name, disabled: true }],
                Spread: [, [Validators.required]],
                ID : 0,
                SpecificSwapCurveResultID : this.data?.element?.ID
              })
            );
          });
        });
    }
  }

  AddFixing(item) {
    this.ProjectionCurve.push(
      this.fb.group({
        ID: item.ID || 0,
        SwapCurveResultID: this.data?.element?.ID || 0,
        SpecificSwapCurveResultID: this.data?.element?.ID,
        Fixing: { value: item.Fixing || null, disabled: true },
        ProjectionCurveID: item.ProjectionCurveID || null,
      })
    );
  }

  AddDiscountItem(element) {
    this.DiscountCurve.push(
      this.fb.group({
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
                    Spread: [s.Spread, [Validators.required]],
                  });
                })
              )
            : this.fb.array([]),
      })
    );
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
