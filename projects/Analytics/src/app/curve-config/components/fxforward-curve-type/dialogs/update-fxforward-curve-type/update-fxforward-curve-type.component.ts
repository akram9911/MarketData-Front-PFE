import { T } from "@angular/cdk/keycodes";
import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { forkJoin, Observable } from "rxjs";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { CurveConfigCurrency } from "../../../../common/enums";
import { CurveTenorConfig } from "../../../curve-tenor-config/models/curve-tenor-config.model";
import { CurveTenorConfigService } from "../../../curve-tenor-config/services/curve-tenor-config.service";
import { CurveResultService } from "../../../curve-type-config/services/curve-result.service";
import { InstrumentConfigurationService } from "../../../instrument-configuration/services/instrument-configuration.service";
import { FxForwardCurveResult } from "../../models/fxforward-curve-result.model";
import { FxForwardSpread } from "../../models/fxforward-spread.model";
import { FxForwardCurveResultService } from "../../services/fxforward-curve-result.service";
import { FxforwardSpreadService } from "../../services/fxforward-spread.service";

@Component({
  selector: "app-update-fxforward-curve-type",
  templateUrl: "./update-fxforward-curve-type.component.html",
  styleUrls: ["./update-fxforward-curve-type.component.scss"],
})
export class UpdateFxforwardCurveTypeComponent implements OnInit {
  updateForm: FormGroup;
  errors;

  currencies = CurveConfigCurrency;
  AllcurveTypes = [];
  curveTypes = [];
  curveTenorConfigs = [];

  constructor(
    public dialogRef: MatDialogRef<UpdateFxforwardCurveTypeComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private curveResultService: CurveResultService,
    private curveTenorService: CurveTenorConfigService,
    private fxforwardCurveTypeService: FxForwardCurveResultService,
    private fxForwardSpreadService: FxforwardSpreadService,
    private snackbar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      Currency: [this.data.element?.Currency],
      CurveResultID: [this.data.element?.CurveResultID],
      Spreads: this.fb.array([]),
    });
    if(this.data.element !== null){
      this.data.element?.FxForwardSpreads?.length > 0 &&
      this.data.element?.FxForwardSpreads.map((x) => {
        this.Spreads.push(
          this.fb.group({
            Tenor: { value: x.Tenor, disabled: true },
            Spread: x.Spread,
            ID: x.ID,
          })
        );
      });
    }



    this.updateForm.get("CurveResultID").valueChanges.subscribe((v) => {
      this.changeCurveType(v);
    });

    this.updateForm.get("Currency").valueChanges.subscribe((v) => {
      if (v === "ALL_CURRENCIES") {
        this.curveTypes = this.AllcurveTypes;
      } else {
        this.curveTypes = this.AllcurveTypes.filter((x) => x.Currency === v);
      }
    });
  }

  get Spreads() {
    return this.updateForm.controls.Spreads as FormArray;
  }

  deleteSpread(i) {
    if (this.Spreads.controls[i].value.ID !== null) {
      this.fxForwardSpreadService
        .Delete(this.Spreads.controls[i].value.ID)
        .subscribe(
          (res) => {
            //
            this.Spreads.removeAt(i);
          },
          (err) => {
            this.errors = err;
          }
        );
    } else {
      this.Spreads.removeAt(i);
    }
  }

  changeCurveType(curveTypeId): void {
    if (this.Spreads.value.filter((s) => s.ID !== null).length > 0) {
      this.snackbar
        .open(
          "Spread configuration detected ! would you want to delete existing configuration ? ",
          "Ok"
        )
        .onAction()
        .subscribe(() => {
          let spreadObs: Observable<FxForwardSpread>[] = [];
          this.Spreads.value.map((spread) => {
            spreadObs.push(this.fxForwardSpreadService.Delete(spread.ID));
          });
          forkJoin(spreadObs).subscribe((res) => {
            this.updateForm.controls.Spreads = this.fb.array([]);
            this.fillSpreads(curveTypeId);
          });
        });
    } else {
      this.updateForm.controls.Spreads = this.fb.array([]);
      this.fillSpreads(curveTypeId);
    }
  }

  fillSpreads(curveTypeId): void {
    const { CurrencyOne, CurveType } = this.curveTypes.find(
      (x) => x.ID === curveTypeId
    );
    const tenors =
      this.curveTenorConfigs.find(
        (tc) => tc.CurveType === CurveType && tc.Currency === CurrencyOne
      )?.TenorConfigs || [];

    if (tenors.length > 0) {
      tenors.map((tenor) => {
        this.Spreads.push(
          this.fb.group({
            Tenor: { value: tenor.Tenor, disabled: true },
            Spread: 0,
            ID: null,
          })
        );
      });
    }
  }

  fillLists(): void {
    this.curveResultService.GetAll().subscribe(
      (res) => {
        this.AllcurveTypes = res;
        this.curveTypes = res;
        console.log(this.curveTypes)
      },
      (err) => (this.curveTypes = [])
    );
  }

  submitToWizard(): void {
    this.dialogRef.close({
      status : DialogResponseStatus.Success,
      data : this.updateForm.getRawValue()
    });
  }

  submit(): void {
    let obs: Observable<FxForwardCurveResult>;
    if (this.data.update) {
      obs = this.fxforwardCurveTypeService.Update(
        this.data.element.ID,
        this.updateForm.value
      );
    } else {
      obs = this.fxforwardCurveTypeService.Add(this.updateForm.value);
    }

    obs.subscribe(
      (res) => {
        const FxForwardCurveTypeID = this.data.element?.ID || res.ID;
        let spreadObs: Observable<FxForwardSpread>[] = [];
        this.Spreads.getRawValue().map((spread) => {
          console.log(spread);
          spreadObs.push(
            spread.ID === null
              ? this.fxForwardSpreadService.Add({
                  ...spread,
                  FxForwardCurveTypeID,
                })
              : this.fxForwardSpreadService.Update(spread.ID, {
                  ...spread,
                  FxForwardCurveTypeID,
                })
          );
        });
        forkJoin(spreadObs).subscribe(
          (res) => {
            this.dialogRef.close({ status: DialogResponseStatus.Success });
          },
          (err) => {
            this.errors = err;
          }
        );
      },
      (err) => {
        this.errors = err;
        //this.matchErrorsWithFormControls();
      }
    );
  }
  onNoClick(): void {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }
}
