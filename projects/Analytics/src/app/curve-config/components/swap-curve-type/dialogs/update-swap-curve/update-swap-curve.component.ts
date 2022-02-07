import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { CurveTypeMap } from "projects/MarketData/src/app/common/enums.enum";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { Observable } from "rxjs";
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
import { CurveTypeConfig } from "../../../curve-type-config/models/curve-type-config.model";
import { CurveTypeConfigService } from "../../../curve-type-config/services/curve-type-config.service";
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

  constructor(
    public dialogRef: MatDialogRef<UpdateSwapCurveComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private swapCurveService: SwapCurveResultService,
    private instrumentConfigService: InstrumentConfigurationService,
    private curveTypeService: CurveTypeConfigService,
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      Curve: [this.data.element?.Curve, [ServerValidation]],
      Currency: [this.data.element?.Currency, [ServerValidation]],
      CurveTypeConfigID: [
        {
          value: this.data.element?.CurveTypeConfigID,
          disabled: this.data.element?.IsBasedOnCustomFixing,
        },
        [ServerValidation],
      ],
      InstrumentConfigID: [
        this.data.element?.InstrumentConfigID || this.data.instrument,
        [ServerValidation],
      ],
      IsBasedOnCustomFixing: [
        this.data.element?.IsBasedOnCustomFixing || false,
        [ServerValidation],
      ],
      SwapFixingConfigs: this.fb.array([]),
    });

    //watch isbasedoncustomfixing to disable and enable proper inputs
    this.updateForm.get("IsBasedOnCustomFixing").valueChanges.subscribe((v) => {
      if (v) {
        this.updateForm.get("CurveTypeConfigID").disable();
        this.fixingSelection = true;
      } else {
        this.updateForm.get("CurveTypeConfigID").enable();
        this.fixingSelection = false;
      }
    });

    this.updateForm.get("InstrumentConfigID").valueChanges.subscribe((v) => {
      if (this.fixingSelection) {
        this.chargeFixings(
          this.instrumentConfigs.find((x) => x.ID === v)?.Folder.Name
        );
      }
    });

    this.updateForm.get("Currency").valueChanges.subscribe((v) => {
      this.curveTypes = this.allCurveTypes.filter((x) => x.CurrencyOne == v);
    });
  }

  get SwapFixings(): FormArray {
    return this.updateForm.get("SwapFixingConfigs") as FormArray;
  }

  fillLists(): void {
    this.instrumentConfigService.GetAll().subscribe(
      (res) => {
        this.instrumentConfigs = res.filter(
          (x) => x.Instrument === InstrumentMap.get(Instrument.SwapDeal)
        );
        if (this.data.instrument) {
          this.chargeFixings(
            this.instrumentConfigs.find((x) => x.ID === this.data.instrument)
              ?.Folder?.Name || ""
          );
        }
      },
      (err) => (this.instrumentConfigs = [])
    );

    this.curveTypeService.GetAll().subscribe(
      (res) => {
        this.allCurveTypes = res;
        this.curveTypes = res;
      },
      (err) => (this.curveTypes = [])
    );
  }

  chargeFixings(folder): void {
    this.swapCurveService.getFixingsByFolder(folder).subscribe((res) => {
      res.map((fixing) => {
        this.SwapFixings.push(
          this.fb.group({
            ID: null,
            Fixing: { value: fixing, disabled: true },
            CurveTypeConfigID: [],
          })
        );
      });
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
