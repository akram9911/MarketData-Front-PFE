import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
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
import { CurveResult } from "../../../curve-type-config/models/curve-result.model";
import { CurveResultService } from "../../../curve-type-config/services/curve-result.service";
import {
  Instrument,
  InstrumentMap,
} from "../../../instrument-configuration/models/instrument-configuration.model";
import { InstrumentConfigurationService } from "../../../instrument-configuration/services/instrument-configuration.service";
import { SwapCurveResult } from "../../models/swap-curve-result.model";
import { SwapCurveResultService } from "../../services/swap-curve-result.service";
import { SwapFixingService } from "../../services/swap-fixing.service";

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
      Curve: [this.data.element?.Curve, [ServerValidation]],
      Currency: [this.data.element?.Currency, [ServerValidation]],
      CurveResultID: [this.data.element?.CurveResultID, [ServerValidation]],
      IsBasedOnCustomFixing: [
        this.data.element?.IsBasedOnCustomFixing || false,
        [ServerValidation],
      ],
      SwapFixingConfigs: this.fb.array([]),
    });

    if (
      this.data.element?.IsBasedOnCustomFixing &&
      this.data.element?.SwapFixingConfigs.length > 0
    ) {
      this.updateForm.get("CurveResultID").disable();
      this.fixingSelection = true;
      this.data.element?.SwapFixingConfigs.map((x) => {
        this.AddFixing(x);
      });
    }

    //watch isbasedoncustomfixing to disable and enable proper inputs
    this.updateForm.get("IsBasedOnCustomFixing").valueChanges.subscribe((v) => {
      if (v) {
        this.updateForm.get("CurveResultID").disable();
        this.updateForm.get("CurveResultID").patchValue(null)
        this.chargeFixings();
        this.fixingSelection = true;
      } else {
        this.updateForm.get("CurveResultID").enable();
        this.fixingSelection = false;
      }
    });

    this.updateForm.get("Currency").valueChanges.subscribe((v) => {
      this.curveTypes = this.allCurveTypes.filter((x) => x.Currency == v);
    });

    this.updateForm.get("Curve").valueChanges.subscribe((v) => {
      if (v === "Discounting") {
        this.updateForm.get("IsBasedOnCustomFixing").disable();
        this.updateForm.patchValue({ IsBasedOnCustomFixing: false });
        this.fixingSelection = false;
      } else if (v === "Projection") {
        this.updateForm.get("IsBasedOnCustomFixing").enable();
      }
    });
  }

  get SwapFixings(): FormArray {
    return this.updateForm.get("SwapFixingConfigs") as FormArray;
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
    this.updateForm.setControl("SwapFixingConfigs", this.fb.array([]));
    this.fixingsLoading = true;
    if (this.data.CurveConfigurationType === "DealsIds") {
      this.swapCurveService
        .getFixingsByDealIds(this.data.deals)
        .subscribe((res) => {
          res.map((fixing) => {
            this.AddFixing({ Fixing: fixing });
          });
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
          this.fixingsLoading = false;
          fixings.map((f) => {
            this.AddFixing({
              ID: null,
              Fixing: f,
              CurveResultID: null,
            });
          });
        } else {
          this.fixingsLoading = false;
        }
      });
    }
  }

  AddFixing(item) {
    this.SwapFixings.push(
      this.fb.group({
        ID: item.ID || null,
        Fixing: { value: item.Fixing || null, disabled: true },
        CurveResultID: item.CurveResultID || null,
      })
    );
  }

  submitToWizard(): void {
    this.dialogRef.close({
      status : DialogResponseStatus.Success,
      data : this.updateForm.getRawValue()
    });
  }

  submit(): void {
    let obs: Observable<SwapCurveResult>;
    if (this.data.update) {
      obs = this.swapCurveService.Update(
        this.data.element.ID,
        this.updateForm.value
      );
    } else {
      obs = this.swapCurveService.Add(this.updateForm.value);
    }

    const swapFixingIds = this.updateForm.value.IsBasedOnCustomFixing
      ? this.updateForm.value.SwapFixingConfigs
      : [];

    obs.subscribe(
      (res) => {
        this.swapCurveService
          .UpdateFixings(this.data.element?.ID || res.ID, swapFixingIds)
          .subscribe(
            (fixingRes) => {
              this.dialogRef.close({
                status: DialogResponseStatus.Success,
              });
            },
            (err) => {
              this.errors = err;
            }
          );
      },
      (err) => {
        this.errors = err;
        this.matchErrorsWithFormControls();
      }
    );
  }

  matchErrorsWithFormControls() {
    Object.keys(this.errors).map((key) => {
      this.updateForm.controls[key].setErrors({
        ServerValidation: true,
      });
    });
  }

  onNoClick(): void {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }
}
