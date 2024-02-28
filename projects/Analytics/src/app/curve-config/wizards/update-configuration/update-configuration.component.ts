import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormArray, UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import {
  MatLegacyDialog as MatDialog,
  MatLegacyDialogRef as MatDialogRef,
  MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA,
} from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import { FolderService } from "projects/Deals/src/app/common/basic.service";
import { forkJoin, Observable } from "rxjs";
import { ConfirmationDialogComponent } from "src/app/core/ui/components/confirmation-dialog/confirmation-dialog.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { InstrumentConfigurationType } from "../../common/enums";
import { UpdateBondCurveComponent } from "./instrument-dialogs/update-bond-curve/update-bond-curve.component";
import { UpdateFxforwardCurveTypeComponent } from "./instrument-dialogs/update-fxforward-curve-type/update-fxforward-curve-type.component";
import { Instrument } from "../../components/instrument-configuration/models/instrument-configuration.model";
import { UpdateSpecificConfigComponent } from "../../components/specific-config/dialogs/update-specific-config/update-specific-config.component";
import { UpdateSwapCurveComponent } from "./instrument-dialogs/update-swap-curve/update-swap-curve.component";
import { InstrumentResultsDetailsComponent } from "../../dialogs/instrument-results-details/instrument-results-details.component";
import { SelectFolderComponent } from "../../dialogs/select-folder/select-folder.component";
import { CurveConfigFolderService } from "../../services/curve-config-folder.service";
import { DeskService } from "../../services/desk.service";
import { PricingConfigurationService } from "../../services/pricing-configuration.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DealsSelectionComponent } from "../../components/instrument-configuration/components/deals-selection/deals-selection.component";
import { DealsListingComponent } from "../../dialogs/deals-listing/deals-listing.component";
import { includes } from "lodash";

@Component({
  selector: "app-update-configuration",
  templateUrl: "./update-configuration.component.html",
  styleUrls: ["./update-configuration.component.scss"],
})
export class UpdateConfigurationComponent implements OnInit {
  updateForm: UntypedFormGroup;
  errors;
  formGroupErrors = {
    General: false,
    GeneralConfigurations: false,
    SpecificConfigurations: false,
  };

  instruments = Instrument;
  selectedInstrument;

  //Folders step
  selectedFolders = [];
  folders = [];
  addFolderDisabled = false;
  folderStepLoading = false;

  //deals step
  allSelectedDealsIds = [];

  //lists
  desks = [];

  configurationTypes = InstrumentConfigurationType;
  constructor(
    public dialogRef: MatDialogRef<UpdateConfigurationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialog: MatDialog,
    private fb: UntypedFormBuilder,
    private snackbar: MatSnackBar,
    private deskService: DeskService,
    private dealsFolderService: FolderService,
    private folderService: CurveConfigFolderService,
    private pricingConfigurationService: PricingConfigurationService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      ID: this.data?.element?.ID,
      Name: [this.data?.element?.Name || "", [ServerValidation]],
      DeskID: [this.data?.element?.DeskID || "", [ServerValidation]],
      IsDefault: [this.data?.element?.IsDefault || false, [ServerValidation]],
      GlobalConfigurations: this.fb.array([]),
      SpecificConfigurations: this.fb.array([]),
    });

    if (this.data.update) {
      this.loadGlobalConfigurations(this.data?.element.GlobalConfigurations);
      this.loadSpecificConfiguration(this.data?.element.SpecificConfigurations);
    }
  }

  get GlobalConfigurations(): UntypedFormArray {
    return this.updateForm.get("GlobalConfigurations") as UntypedFormArray;
  }

  get SpecificConfigurations(): UntypedFormArray {
    return this.updateForm.get("SpecificConfigurations") as UntypedFormArray;
  }

  initInstrumentsGroup() {
    return this.fb.array(
      ["BondDeal", "SwapDeal", "FxForwardDeal"].map((i) =>
        this.fb.group({
          Instrument: i,
          InstrumentCurveResult: this.fb.array([]),
        })
      )
    );
  }

  getInstrumentConfigs(idx): UntypedFormArray {
    return this.updateForm.get(
      `GlobalConfigurations.${idx}.InstrumentConfigurations`
    ) as UntypedFormArray;
  }

  AddFolder(folders: any[]): void {
    if (!this.selectedFolders.includes(folders.map((x) => x.Name))) {
      this.selectedFolders = this.selectedFolders.concat(
        folders.map((x) => x.Name)
      );
      this.addFolderDisabled =
        this.selectedFolders.length === this.folders.length;
      this.folderStepLoading = true;
      forkJoin(
        folders.map((f) => this.dealsFolderService.GetInstruments(f.Name))
      ).subscribe((res) => {
        const instruments: any = res.reduce((p: any[], c: any[]) => {
          return p.concat(c.filter((x) => p.indexOf(x) < 0));
        }, []);

        this.GlobalConfigurations.push(
          this.fb.group({
            ID: 0,
            Folders: [
              folders.map((x) => {
                return { ID: x.ID, Name: x.Name };
              }),
            ],
            InstrumentConfigurations: this.fb.array(
              instruments.map((instrument) => {
                return this.fb.group({
                  Instrument: instrument,
                  InstrumentCurveResult: null,
                });
              })
            ),
          })
        );
        this.folderStepLoading = false;
      });
    } else {
      this.snackbar.open(`Folders already selected !`, "Ok", {
        duration: 2000,
      });
    }
  }

  deleteFolder(e, i) {
    //TODO : add saved folders logic
    e.preventDefault();
    this.dialog
      .open(ConfirmationDialogComponent, {
        data: {
          message: "Are you sure you want to delete this folder selection ? ",
        },
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          const folders = this.GlobalConfigurations.at(i).value.Folders;
          this.selectedFolders = this.selectedFolders.filter(
            (f) => !folders.map((x) => x.Name).includes(f)
          );
          this.addFolderDisabled =
            this.selectedFolders.length === this.folders.length;
          this.GlobalConfigurations.removeAt(i);
        }
      });
  }

  deleteDealsConfiguration(i) {
    this.SpecificConfigurations.removeAt(i);
  }

  fillLists(): void {
    this.deskService.GetAll().subscribe(
      (res) => {
        this.desks = res;
      },
      (err) => {
        this.desks = [];
      }
    );
    this.folderStepLoading = true;
    this.folderService.GetAll().subscribe(
      (res) => {
        this.folders = res;
        this.folderStepLoading = false;
      },
      (err) => {
        this.folders = [];
      }
    );
  }

  SelectFolderDialog(): void {
    this.dialog
      .open(SelectFolderComponent, {
        data: {
          excludedFolders: this.selectedFolders,
          allFolders: this.folders,
        },
        width: "30%",
        disableClose: true,
      })
      .afterClosed()
      .subscribe((res) => {
        if (res.selection) {
          this.AddFolder(res.folders);
        }
      });
  }

  AddSpecificConfiguration(): void {
    this.dialog
      .open(UpdateSpecificConfigComponent, {
        width: "80%",
        maxHeight: "90vh",
        disableClose: true,
      })
      .afterClosed()
      .subscribe((res) => {
        if (res.status === DialogResponseStatus.Success) {
          if (
            res.data.deals
              .map((x) => x.ExternalID)
              .some((x) => this.allSelectedDealsIds.indexOf(x) > -1)
          ) {
            this.snackbar.open(
              "Some or all of the selected deals are already included in previous configurations ! ",
              "Ok",
              { duration: 2000 }
            );
          } else {
            this.allSelectedDealsIds = this.allSelectedDealsIds.concat(
              ...res.data.deals.map((x) => x.ExternalID)
            );
            this.SpecificConfigurations.push(
              this.fb.group({
                ID: 0,
                Instrument: [res.data.instrument],
                Deals: [res.data.deals],
                InstrumentCurveResult: [],
                Criteria: [res.data.searchCriteria],
              })
            );
          }
        }
      });
  }

  attachResultToInstrumentDialog(instrumentResult, indexes, configurationType) {
    if (configurationType === InstrumentConfigurationType.DealsIds) {
      // cas configuration deals
      this.SpecificConfigurations.at(indexes.dealsIdx).patchValue({
        InstrumentCurveResult: instrumentResult,
      });
    } else if (configurationType === InstrumentConfigurationType.Folder) {
      // cas configuration folder
      const instrumentResults = this.updateForm.get(
        `GlobalConfigurations.${indexes.folderIdx}.InstrumentConfigurations.${indexes.instrumentIdx}`
      );
      instrumentResults.patchValue({
        InstrumentCurveResult: instrumentResult,
      });
    }
  }

  OpenInstrumentConfiguration(
    element,
    indexes,
    configurationType: InstrumentConfigurationType,
    folders,
    deals,
    criteria = null
  ): void {
    this.dialog
      .open(this.getInstrumentDialog(element.Instrument), {
        data: {
          element: element?.InstrumentCurveResult || null,
          update: false,
          folders: folders.map((f) => f?.Name),
          deals: deals,
          CurveConfigurationType:
            configurationType === InstrumentConfigurationType.DealsIds
              ? "DealsIds"
              : "Folder",
          criteria,
          errors: this.globalErrors
            .filter((key) =>
              key.key.search(
                `pricingConfig.GlobalConfigurations[${indexes.folderIdx}].BondCurveResult`
              )
            )
            .map((e) => {
              return {
                ...e,
                key: e.key.replace(
                  `pricingConfig.GlobalConfigurations[${indexes.folderIdx}].BondCurveResult.`,
                  ""
                ),
              };
            }),
        },
        width: "90%",
        disableClose: true,
      })
      .afterClosed()
      .subscribe((res) => {
        if (res.status == DialogResponseStatus.Success) {
          this.attachResultToInstrumentDialog(
            res.data,
            indexes,
            configurationType
          );
        }
      });
  }

  getInstrumentDialog(instrument): any {
    switch (instrument) {
      case "BondDeal":
        return UpdateBondCurveComponent;
      case "SwapDeal":
        return UpdateSwapCurveComponent;
      case "FxForwardDeal":
        return UpdateFxforwardCurveTypeComponent;
    }
  }

  loadGlobalConfigurations(globalConfigurations: any[]) {
    if (globalConfigurations) {
      const collapsedFolders = globalConfigurations.map((x) => {
        return {
          ...x,
          group: x.Folders.map((f) => f.ID).toString(),
        };
      });
      const folderGroups = collapsedFolders.reduce((prev, curr) => {
        (prev[curr.group] = prev[curr.group] || []).push(curr);
        return prev;
      }, []);

      Object.keys(folderGroups).map((key) => {
        //remove folders from selection
        this.selectedFolders = this.selectedFolders.concat(
          folderGroups[key][0].Folders.map((x) => x?.Name)
        );

        //update folder selection instruments
        const savedInstruments: any[] = folderGroups[key].map((item) => {
          return item.Instrument;
        });
        forkJoin(
          folderGroups[key][0].Folders.map((x) =>
            this.dealsFolderService.GetInstruments(x.Name)
          )
        ).subscribe((res) => {
          const instruments: any = res.reduce((p: any[], c: any[]) => {
            return p.concat(
              c.filter(
                (x) => p.indexOf(x) < 0 && savedInstruments.indexOf(x) < 0
              )
            );
          }, []);

          //add global config form group
          this.GlobalConfigurations.push(
            this.fb.group({
              Folders: [folderGroups[key][0].Folders],
              InstrumentConfigurations: this.fb.array(
                folderGroups[key]
                  .map((item) => {
                    return this.fb.group({
                      ID: item?.ID,
                      Instrument: item.Instrument,
                      InstrumentCurveResult:
                        item.Instrument === "BondDeal"
                          ? item.BondCurveResult
                          : item.Instrument === "SwapDeal"
                          ? item.SwapCurveResult
                          : item.FxForwardCurveResult,
                    });
                  })
                  .concat(
                    instruments.map((nitem) => {
                      return this.fb.group({
                        ID: 0,
                        Instrument: nitem,
                        InstrumentCurveResult: null,
                      });
                    })
                  )
              ),
            })
          );
        });
      });
    }
  }

  loadSpecificConfiguration(specificConfigurations: any[]) {
    if (specificConfigurations) {
      this.SpecificConfigurations.clear();
      specificConfigurations.map((x) => {
        this.allSelectedDealsIds.push(x.Deals.map((deal) => deal.ExternalID));
        this.SpecificConfigurations.push(
          this.fb.group({
            ID: x?.ID,
            Instrument: [x.Instrument],
            Deals: [
              x.Deals.map((deal) => {
                return { ExternalID: deal.ExternalID };
              }),
            ],
            InstrumentCurveResult: [
              x.Instrument === "SwapDeal"
                ? x.SpecificSwapCurveResult
                : x.Instrument === "BondDeal"
                ? x.SpecificBondCurveResult
                : x.SpecificFxForwardCurveResult,
            ],
          })
        );
      });
    }
  }

  OpenDealSelection(instrument, deals) {
    this.dialog.open(DealsListingComponent, {
      data: {
        instrument,
        deals,
      },
      width: "70%",
    });
  }

  wizardSubmit() {
    this.formGroupErrors = {
      General: false,
      GeneralConfigurations: false,
      SpecificConfigurations: false,
    };
    if (this.data.update) {
      this.pricingConfigurationService
        .PutComplex(this.getValueFromForm(), this.data.element.ID)
        .subscribe(
          (res) => {
            this.dialogRef.close({ status: DialogResponseStatus.Success });
          },
          (err) => {
            this.errors = err;
            //this.matchErrorsWithForm();
            this.matchErrorsWithForm(err.message);
          }
        );
    } else {
      this.pricingConfigurationService
        .PostComplex(this.getValueFromForm())
        .subscribe(
          (res) => {
            this.dialogRef.close({ status: DialogResponseStatus.Success });
          },
          (err) => {
            this.errors = err.message;
            this.matchErrorsWithForm(err.message);
          }
        );
    }
  }

  getValueFromForm() {
    const formRawValue = this.updateForm.getRawValue();
    const globalConfigurations = [];
    const specificConfigurations = [];
    formRawValue.GlobalConfigurations.map((folderGroup) => {
      folderGroup.InstrumentConfigurations.map((instrumentConfig) => {
        if (instrumentConfig.InstrumentCurveResult != null) {
          globalConfigurations.push({
            ID: instrumentConfig?.ID || 0,
            PricingConfigurationID: formRawValue?.ID,
            Folders: folderGroup.Folders.map((f) => {
              return { ID: f.ID };
            }),
            Instrument: instrumentConfig.Instrument,
            BondCurveResult:
              instrumentConfig.Instrument === "BondDeal"
                ? instrumentConfig.InstrumentCurveResult
                : null,
            SwapCurveResult:
              instrumentConfig.Instrument === "SwapDeal"
                ? instrumentConfig.InstrumentCurveResult
                : null,
            FxForwardCurveResult:
              instrumentConfig.Instrument === "FxForwardDeal"
                ? instrumentConfig.InstrumentCurveResult
                : null,
          });
        }
      });
    });
    formRawValue.SpecificConfigurations.map((specificConfig) => {
      specificConfigurations.push({
        ID: specificConfig?.ID || 0,
        PricingConfigurationID: formRawValue?.ID,
        Instrument: specificConfig.Instrument,
        Deals: specificConfig.Deals,
        SpecificBondCurveResult:
          specificConfig.Instrument === "BondDeal"
            ? specificConfig.InstrumentCurveResult
            : null,
        SpecificSwapCurveResult:
          specificConfig.Instrument === "SwapDeal"
            ? specificConfig.InstrumentCurveResult
            : null,
        SpecificFxForwardCurveResult:
          specificConfig.Instrument === "FxForwardDeal"
            ? specificConfig.InstrumentCurveResult
            : null,
      });
    });
    return {
      ID: formRawValue?.ID || null,
      Name: formRawValue.Name,
      IsDefault: formRawValue.IsDefault,
      DeskID: formRawValue.DeskID,
      GlobalConfigurations: globalConfigurations,
      SpecificConfigurations: specificConfigurations,
    };
  }

  specificErrors = [];
  globalErrors = [];
  matchErrorsWithForm(err) {
    Object.keys(err).map((key) => {
      if (["DeskID", "Name"].includes(key)) {
        this.formGroupErrors.General = true;
        this.updateForm.get(key).setErrors({ ServerValidation: true });
        return;
      } else if (key.search("SpecificConfigurations") > 0) {
        this.specificErrors.push(err[key]);
        this.formGroupErrors.SpecificConfigurations = true;
        return;
      } else if (key.search("GlobalConfigurations") > 0) {
        this.globalErrors.push({ key, error: err[key] });
        this.formGroupErrors.GeneralConfigurations = true;
        return;
      }
    });
  }
}
