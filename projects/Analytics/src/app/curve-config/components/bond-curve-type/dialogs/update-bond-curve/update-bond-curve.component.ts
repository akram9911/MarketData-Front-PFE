import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { forkJoin, Observable } from "rxjs";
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
import {
  Instrument,
  InstrumentConfiguration,
  InstrumentMap,
} from "../../../instrument-configuration/models/instrument-configuration.model";
import { InstrumentConfigurationService } from "../../../instrument-configuration/services/instrument-configuration.service";
import { BondCurveResult } from "../../models/bond-curve-result.model";
import { BondCurveResultService } from "../../services/bond-curve-result.service";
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
  indexations = SwapLegIndexation;

  curveTypeMap = CurveTypeMap;
  countriesMap = CurveConfigCountryMap;
  currenciesMap = CurveConfigCurrencyMap;
  tenorsMap = CurveConfigTenorMap;

  allCurveTypes = [];
  curveTypes = [];
  instrumentConfigs = [];
  errors;

  bondFixings = [];
  fixingSelection = false;
  constructor(
    public dialogRef: MatDialogRef<UpdateBondCurveComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private bondctService: BondCurveResultService,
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
      BondFixingConfigs: this.fb.array([]),
    });

    this.updateForm.get("InstrumentConfigID").valueChanges.subscribe((v) => {
      if (this.fixingSelection) {
        this.chargeFixings(v);
      }
    });

    //watch isbasedoncustomfixing to disable and enable proper inputs
    this.updateForm.get("IsBasedOnCustomFixing").valueChanges.subscribe((v) => {
      if (v) {
        this.updateForm.get("CurveTypeConfigID").disable();
        this.fixingSelection = true;
        this.chargeFixings(this.updateForm.value.InstrumentConfigID);
      } else {
        this.updateForm.get("CurveTypeConfigID").enable();
        this.fixingSelection = false;
      }
    });

    this.updateForm.get("Currency").valueChanges.subscribe((v) => {
      this.curveTypes = this.allCurveTypes.filter((x) => x.CurrencyOne === v);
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

  get BondFixings(): FormArray {
    return this.updateForm.get("BondFixingConfigs") as FormArray;
  }

  fillLists(): void {
    this.instrumentConfigService.GetAll().subscribe(
      (res) => {
        this.instrumentConfigs = res.filter(
          (x) => x.Instrument === InstrumentMap.get(Instrument.BondDeal)
        );
        if (
          this.data.element != null &&
          this.data.element.IsBasedOnCustomFixing
        ) {
          this.fixingSelection = true;
          this.addFixings(this.data.element.BondFixings);
        }
      },
      (err) => (this.instrumentConfigs = [])
    );

    this.curveTypeService.GetAll().subscribe(
      (res) => {
        this.curveTypes = res;
        this.allCurveTypes = res;
      },
      (err) => (this.curveTypes = [])
    );
  }

  chargeFixings(instrumentConfigID): void {
    this.updateForm.setControl("BondFixingConfigs", this.fb.array([]));
    const instrumentConfig: InstrumentConfiguration =
      this.instrumentConfigs.find((x) => x.ID === instrumentConfigID);
    if (instrumentConfig.CurveConfigurationType === "DealsIds") {
      this.bondctService
        .getFixingsByDealIds(
          instrumentConfig.DealConfigs.map((dc) => dc.DealID)
        )
        .subscribe((res) => {
          res.map((fixing) => {
            this.AddFixing({ Fixing: fixing });
          });
        });
    } else {
      this.bondctService
        .getFixingsByFolder(instrumentConfig?.Folder?.Name || "")
        .subscribe((res) => {
          res.map((fixing) => {
            this.AddFixing({
              ID: null,
              Fixing: fixing,
              CurveTypeConfigID: null,
            });
          });
        });
    }
  }

  AddFixing(item) {
    this.BondFixings.push(
      this.fb.group({
        ID: item.ID || null,
        Fixing: { value: item.Fixing || null, disabled: true },
        CurveTypeConfigID: item.CurveTypeConfigID || null,
      })
    );
  }

  addFixings(fixings): void {
    if (fixings.length > 0) {
      fixings.map((fixing) => {
        this.BondFixings.push(
          this.fb.group({
            ID: fixing.ID,
            Fixing: { value: fixing.Fixing, disabled: true },
            CurveTypeConfigID: [fixing.CurveTypeConfigID],
          })
        );
      });
    }
  }

  submit(): void {
    let obs: Observable<BondCurveResult>;
    if (this.data.update) {
      obs = this.bondctService.Update(
        this.data.element.ID,
        this.updateForm.value
      );
    } else {
      obs = this.bondctService.Add(this.updateForm.value);
    }

    obs.subscribe(
      (res) => {
        if (this.fixingSelection) {
          this.submitFixings(res);
        } else {
          this.dialogRef.close({ status: DialogResponseStatus.Success });
        }
      },
      (err) => {
        this.errors = err;
        this.matchErrorsWithFormControls();
      }
    );
  }

  submitFixings(bondCurveType): void {
    let fixingsObs: Observable<any>[] = [];
    this.BondFixings.getRawValue().map((item) => {
      if (item.ID) {
        fixingsObs.push(
          this.bondFixingService.Update(item.ID, {
            ...item,
            BondCurveTypeID: this.data.element?.ID || bondCurveType.ID,
          })
        );
      } else {
        fixingsObs.push(
          this.bondFixingService.Add({
            ...item,
            BondCurveTypeID: this.data.element?.ID || bondCurveType.ID,
          })
        );
      }
    });
    forkJoin(fixingsObs).subscribe(
      (res) => {
        this.dialogRef.close({ status: DialogResponseStatus.Success });
      },
      (err) => {
        this.errors = err;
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
