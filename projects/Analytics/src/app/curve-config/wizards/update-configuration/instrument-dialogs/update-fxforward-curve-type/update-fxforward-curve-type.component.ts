import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup, Validators } from "@angular/forms";
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from "@angular/material/dialog";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { CurveConfigCurrency } from "../../../../common/enums";
import { CurveResultService } from "../../../../components/curve-type-config/services/curve-result.service";
import { FxforwardSpreadComponent } from "../../../../dialogs/fxforward-spread/fxforward-spread.component";
export enum CurrencyFlag {
  CCY1,
  CCY2,
}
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
  currencyFlags = CurrencyFlag;

  fxForwardResult = {};

  constructor(
    public dialogRef: MatDialogRef<UpdateFxforwardCurveTypeComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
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
    });

    if (this.data.element !== null) {
      this.data.element?.DiscountingResults.map((x) => {
        this.AddDiscountItem(x);
      });
    } else {
      if (this.data.CurveConfigurationType === "DealsIds") {
        this.AddDiscountItem({
          Currency: this.data?.criteria?.CurrencyOne,
          CurrencyFlag: "CCY1",
          SpecificFxForwardSpreads: [],
        });
        this.AddDiscountItem({
          Currency: this.data?.criteria?.CurrencyTwo,
          CurrencyFlag: "CCY2",
          SpecificFxForwardSpreads: [],
        });
      } else {
        this.AddCCYCouple(
          { CurrencyFlag: "CCY1", Currency: null },
          { CurrencyFlag: "CCY2", Currency: null }
        );
      }
    }
  }

  AddCCYCouple(element1, element2): void {
    this.DiscountCurve.push(
      this.fb.group({
        FxForwardDiscountingCCYResults: this.fb.array([
          this.fb.group({
            ID: element1?.ID || 0,
            FxForwardCurveResultID: this.data?.element1?.ID || 0,
            Currency: [
              {
                value: element1?.Currency,
                disabled: element1?.Currency !== null,
              },
            ],
            CurrencyFlag: [{ value: element1?.CurrencyFlag, disabled: true }],
            DiscountingCurveID: [element1?.DiscountingCurveID],
            FxForwardSpreads:
              element1?.FxForwardSpreads?.length > 0
                ? this.fb.array(
                    element1?.FxForwardSpreads.map((s) => {
                      return this.fb.group({
                        ID: s?.ID || 0,
                        FxForwardDiscountingResultID:
                          s?.FxForwardDiscountingResultID || 0,
                        SpecificFxForwardCurveResultID:
                          s?.SpecificFxForwardCurveResultID || 0,
                        Tenor: [{ value: s.Tenor, disabled: true }],
                        Spread: [s.Spread, [Validators.required]],
                      });
                    })
                  )
                : this.fb.array([]),
          }),
          this.fb.group({
            ID: element2?.ID || 0,
            FxForwardCurveResultID: this.data?.element2?.ID || 0,
            Currency: [
              {
                value: element2?.Currency,
                disabled: element2?.Currency !== null,
              },
            ],
            CurrencyFlag: [{ value: element2?.CurrencyFlag, disabled: true }],
            DiscountingCurveID: [element2?.DiscountingCurveID],
            FxForwardSpreads:
              element2?.FxForwardSpreads?.length > 0
                ? this.fb.array(
                    element2?.FxForwardSpreads.map((s) => {
                      return this.fb.group({
                        ID: s?.ID || 0,
                        FxForwardDiscountingResultID:
                          s?.FxForwardDiscountingResultID || 0,
                        SpecificFxForwardCurveResultID:
                          s?.SpecificFxForwardCurveResultID || 0,
                        Tenor: [{ value: s.Tenor, disabled: true }],
                        Spread: [s.Spread, [Validators.required]],
                      });
                    })
                  )
                : this.fb.array([]),
          }),
        ]),
      })
    );
  }

  get DiscountCurve(): FormArray {
    return this.updateForm.get("DiscountingResults") as FormArray;
  }

  AddGlobalConfiguration() {
    this.AddCCYCouple(
      { CurrencyFlag: "CCY1", Currency: null, DiscountingCurveID: null },
      { CurrencyFlag: "CCY1", Currency: null, DiscountingCurveID: null }
    );
  }

  AddDiscountItem(element) {
    if (this.data.CurveConfigurationType === "DealsIds") {
      this.DiscountCurve.push(
        this.fb.group({
          ID: element?.ID || 0,
          SpecificFxForwardCurveResultID: this.data?.element?.ID || 0,
          Currency: [element?.Currency],
          CurrencyFlag: [{ value: element?.CurrencyFlag, disabled: true }],
          DiscountingCurveID: [element?.DiscountingCurveID],
          SpecificFxForwardSpreads:
            element?.SpecificFxForwardSpreads?.length > 0
              ? this.fb.array(
                  element?.SpecificFxForwardSpreads.map((s) => {
                    return this.fb.group({
                      ID: s?.ID || 0,
                      /* FxForwardDiscountingResultID: s?.FxForwardDiscountingResultID  || 0, */
                      SpecificFxForwardCurveCCYResultID:
                        s?.SpecificFxForwardCurveCCYResultID || 0,
                      Tenor: [{ value: s.Tenor, disabled: true }],
                      Spread: [s.Spread, [Validators.required]],
                    });
                  })
                )
              : this.fb.array([]),
        })
      );
    } else {
      this.DiscountCurve.push(
        this.fb.group({
          ID: element?.ID || 0,
          FxForwardCurveResultID: this.data?.element?.ID || 0,
          Currency: [
            { value: element?.Currency, disabled: element?.Currency !== null },
          ],
          CurrencyFlag: [{ value: element?.CurrencyFlag, disabled: true }],
          DiscountingCurveID: [element?.DiscountingCurveID],
          FxForwardSpreads:
            element?.FxForwardSpreads?.length > 0
              ? this.fb.array(
                  element?.FxForwardSpreads.map((s) => {
                    return this.fb.group({
                      ID: s?.ID || 0,
                      FxForwardDiscountingResultID:
                        s?.FxForwardDiscountingResultID || 0,
                      SpecificFxForwardCurveResultID:
                        s?.SpecificFxForwardCurveResultID || 0,
                      Tenor: [{ value: s.Tenor, disabled: true }],
                      Spread: [s.Spread, [Validators.required]],
                    });
                  })
                )
              : this.fb.array([]),
        })
      );
    }
  }

  deleteDiscountCurve(idx): void {
    this.DiscountCurve.removeAt(idx);
  }

  loadSpreadsDialog(
    curveResultId,
    configItemId,
    resultItemId,
    fxForwardResultId,
    manualLoad = false
  ) {
    const spreadsArray =
      this.data.CurveConfigurationType === "DealsIds"
        ? (this.updateForm.get(
            `DiscountingResults.${configItemId}.SpecificFxForwardSpreads`
          ) as FormArray)
        : (this.updateForm.get(
            `DiscountingResults.${configItemId}.FxForwardDiscountingCCYResults.${resultItemId}.FxForwardSpreads`
          ) as FormArray);

    this.dialog
      .open(FxforwardSpreadComponent, {
        data: { spreads: spreadsArray.getRawValue(), curveResultId },
        height: "90%",
        disableClose: true,
      })
      .afterClosed()
      .subscribe((spreadsResult) => {
        if (spreadsResult.status === DialogResponseStatus.Success) {
          spreadsArray.clear();

          spreadsResult.data.map((x) => {
            spreadsArray.push(
              this.fb.group({
                ID: 0,
                FxForwardDiscountingResultID: fxForwardResultId || 0,
                Tenor: [{ value: x.Tenor, disabled: true }],
                Spread: [x.Spread, [Validators.required]],
              })
            );
          });
        }
      });
  }

  loadSpreads(
    curveResultId,
    configItemId,
    resultItemId,
    fxForwardResultId,
    manualLoad = false
  ): void {
    const spreadsArray =
      this.data.CurveConfigurationType === "DealsIds"
        ? (this.updateForm.get(
            `DiscountingResults.${configItemId}.SpecificFxForwardSpreads`
          ) as FormArray)
        : (this.updateForm.get(
            `DiscountingResults.${configItemId}.FxForwardDiscountingCCYResults.${resultItemId}.FxForwardSpreads`
          ) as FormArray);
    if (manualLoad || spreadsArray.length > 0) {
      spreadsArray.clear();
      this.curveResultService.GetById(curveResultId).subscribe((res) => {
        res.Tenors.map((t) => {
          spreadsArray.push(
            this.fb.group({
              ID: 0,
              FxForwardDiscountingResultID: fxForwardResultId || 0,
              Tenor: [{ value: t.Name, disabled: true }],
              Spread: [, [Validators.required]],
            })
          );
        });
      });
    }
  }

  /* changeCurveType(curveTypeId): void {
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
  } */

  /* fillSpreads(curveTypeId): void {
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
  } */

  fillLists(): void {
    this.curveResultService.GetAll().subscribe(
      (res) => {
        this.AllcurveTypes = res;
        this.curveTypes = res;
      },
      (err) => (this.curveTypes = [])
    );
  }

  submitToWizard(): void {
    console.log(this.updateForm.getRawValue());
    /*   this.dialogRef.close({
      status: DialogResponseStatus.Success,
      data: {
        ...this.updateForm.getRawValue(),
      },
    }); */
  }

  onNoClick(): void {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }
}
