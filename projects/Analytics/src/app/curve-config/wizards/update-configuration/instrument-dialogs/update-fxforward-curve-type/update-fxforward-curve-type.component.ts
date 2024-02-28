import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import {
  MatLegacyDialog as MatDialog,
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
} from "@angular/material/legacy-dialog";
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
  updateForm: UntypedFormGroup;
  errors;

  currencies = CurveConfigCurrency;
  AllcurveTypes = [];
  curveTypes = [];
  curveTenorConfigs = [];
  currencyFlags = CurrencyFlag;

  fxForwardResult = {};

  loading = true;

  constructor(
    public dialogRef: MatDialogRef<UpdateFxforwardCurveTypeComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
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
      if (this.data.CurveConfigurationType === "DealsIds") {
        this.data.element?.DiscountingResults.map((x) => {
          this.AddDiscountItem(x);
        });
      } else {
        this.data.element?.DiscountingResults.map((x) => {
          if (x.FxForwardDiscountingCCYResults.length > 0) {
            this.AddCCYCouple(x.FxForwardDiscountingCCYResults);
          }
        });
      }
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
        this.AddCCYCouple([
          { CurrencyFlag: "CCY1", Currency: null },
          { CurrencyFlag: "CCY2", Currency: null },
        ]);
      }
    }
  }

  AddCCYCouple(elements: any[]): void {
    this.DiscountCurve.push(
      this.fb.group({
        FxForwardDiscountingCCYResults: this.fb.array(
          elements.map((element) => {
            return this.fb.group({
              ID: element?.ID || 0,
              FxForwardCurveResultID: this.data?.element?.ID || 0,
              Currency: [
                {
                  value: element?.Currency,
                  disabled: element?.Currency !== null,
                },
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
            });
          })
        ),
      })
    );
  }

  get DiscountCurve(): UntypedFormArray {
    return this.updateForm.get("DiscountingResults") as UntypedFormArray;
  }

  AddGlobalConfiguration() {
    this.AddCCYCouple([
      { CurrencyFlag: "CCY1", Currency: null, DiscountingCurveID: null },
      { CurrencyFlag: "CCY2", Currency: null, DiscountingCurveID: null },
    ]);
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
          ) as UntypedFormArray)
        : (this.updateForm.get(
            `DiscountingResults.${configItemId}.FxForwardDiscountingCCYResults.${resultItemId}.FxForwardSpreads`
          ) as UntypedFormArray);

    this.dialog
      .open(FxforwardSpreadComponent, {
        data: {
          spreads: spreadsArray.getRawValue(),
          curveResultId,
          source: "FxForwardDeal",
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
                ID: 0,
                FxForwardDiscountingResultID: fxForwardResultId || 0,
                SpecificFxForwardCurveCCYResultID: fxForwardResultId || 0,
                Tenor: [{ value: x.Tenor, disabled: true }],
                Spread: [x.Spread, [Validators.required]],
              })
            );
          });
        }
      });
  }

  curveSelected(e, idx, itemID) {
    this.loadSpreads(e.ID, idx, null, itemID);
    this.DiscountCurve.at(idx).patchValue({
      DiscountingCurveID: e.ID,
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
          ) as UntypedFormArray)
        : (this.updateForm.get(
            `DiscountingResults.${configItemId}.FxForwardDiscountingCCYResults.${resultItemId}.FxForwardSpreads`
          ) as UntypedFormArray);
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
        this.loading = false;
      },
      (err) => {
        this.curveTypes = [];
        this.loading = false;
      }
    );
  }

  submitToWizard(): void {
    this.dialogRef.close({
      status: DialogResponseStatus.Success,
      data: {
        ...this.updateForm.getRawValue(),
      },
    });
  }

  onNoClick(): void {
    this.dialogRef.close({ status: DialogResponseStatus.Cancel });
  }
}
