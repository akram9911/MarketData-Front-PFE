import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { Observable } from "rxjs";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import {
  Curve,
  CurveConfigCountryMap,
  CurveConfigCurrency,
  CurveConfigCurrencyMap,
  CurveConfigTenorMap,
  CurveTypeMap,
  SwapLegIndexation,
} from "../../../../common/enums";
import { CurveTypeConfigService } from "../../../curve-type-config/services/curve-type-config.service";
import { Instrument, InstrumentMap } from "../../../instrument-configuration/models/instrument-configuration.model";
import { InstrumentConfigurationService } from "../../../instrument-configuration/services/instrument-configuration.service";
import { BondCurveType } from "../../models/bond-curve-type.model";
import { BondCurveTypeService } from "../../services/bond-curve-type.service";
import { BondFixingService } from "../../services/bond-fixing.service";

@Component({
  selector: "app-update-bond-curve",
  templateUrl: "./update-bond-curve.component.html",
  styleUrls: ["./update-bond-curve.component.scss"],
})
export class UpdateBondCurveComponent implements OnInit {
  updateForm: FormGroup;
  curves = Curve;
  currencies = CurveConfigCurrency;
  indexations = SwapLegIndexation

  curveTypeMap = CurveTypeMap;
  countriesMap = CurveConfigCountryMap;
  currenciesMap = CurveConfigCurrencyMap;
  tenorsMap = CurveConfigTenorMap;

  curveTypes = [];
  instrumentConfigs = [];
  errors;

  bondFixings = [];
  constructor(
    public dialogRef: MatDialogRef<UpdateBondCurveComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private bondctService: BondCurveTypeService,
    private instrumentConfigService: InstrumentConfigurationService,
    private curveTypeService: CurveTypeConfigService,
    private bondFixingService: BondFixingService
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
      IsBDT: [this.data.element?.IsBDT || false, [ServerValidation]],
      Indexation: [this.data.element?.Indexation || false, [ServerValidation]],
      BondFixingConfigs: [
        {
          value: this.data.element?.BondFixingConfigs.map((x) => x.ID),
          disabled: !this.data.element?.IsBasedOnCustomFixing,
        },
      ],
    });

    //watch isbasedoncustomfixing to disable and enable proper inputs
    this.updateForm.get("IsBasedOnCustomFixing").valueChanges.subscribe((v) => {
      if (v) {
        this.updateForm.get("CurveTypeConfigID").disable();
        this.updateForm.get("BondFixingConfigs").enable();
      } else {
        this.updateForm.get("CurveTypeConfigID").enable();
        this.updateForm.get("BondFixingConfigs").disable();
      }
    });
  }

  fillLists(): void {
    this.instrumentConfigService.GetAll().subscribe(
      (res) => {
        this.instrumentConfigs = res.filter(
          (x) => x.Instrument === InstrumentMap.get(Instrument.BondDeal)
        );
      },
      (err) => (this.instrumentConfigs = [])
    );

    this.curveTypeService.GetAll().subscribe(
      (res) => {
        this.curveTypes = res;
      },
      (err) => (this.curveTypes = [])
    );

    this.bondFixingService.GetAll().subscribe(
      (res) => {
        this.bondFixings = res;
      },
      (err) => {
        this.bondFixings = [];
      }
    );
  }

  submit(): void {
    let obs: Observable<BondCurveType>;
    if (this.data.update) {
      obs = this.bondctService.Update(
        this.data.element.ID,
        this.updateForm.value
      );
    } else {
      obs = this.bondctService.Add(this.updateForm.value);
    }

    const bondFixingIds = this.updateForm.value.IsBasedOnCustomFixing
      ? this.updateForm.value.BondFixingConfigs
      : [];

    obs.subscribe(
      (res) => {
        this.bondctService.UpdateFixings(this.data.element?.ID || res.ID, bondFixingIds).subscribe(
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
