import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder, FormGroup } from "@angular/forms";
import {
  MatDialog,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";
import { FolderService } from "projects/Deals/src/app/common/basic.service";
import { forkJoin, Observable } from "rxjs";
import { ConfirmationDialogComponent } from "src/app/core/ui/components/confirmation-dialog/confirmation-dialog.component";
import { UpdateBondCurveComponent } from "../../components/bond-curve-type/dialogs/update-bond-curve/update-bond-curve.component";
import { UpdateFxforwardCurveTypeComponent } from "../../components/fxforward-curve-type/dialogs/update-fxforward-curve-type/update-fxforward-curve-type.component";
import { Instrument } from "../../components/instrument-configuration/models/instrument-configuration.model";
import { UpdateSpecificConfigComponent } from "../../components/specific-config/dialogs/update-specific-config/update-specific-config.component";
import { UpdateSwapCurveComponent } from "../../components/swap-curve-type/dialogs/update-swap-curve/update-swap-curve.component";
import { InstrumentResultsDetailsComponent } from "../../dialogs/instrument-results-details/instrument-results-details.component";
import { SelectFolderComponent } from "../../dialogs/select-folder/select-folder.component";
import { CurveConfigFolderService } from "../../services/curve-config-folder.service";
import { DeskService } from "../../services/desk.service";

@Component({
  selector: "app-update-configuration",
  templateUrl: "./update-configuration.component.html",
  styleUrls: ["./update-configuration.component.scss"],
})
export class UpdateConfigurationComponent implements OnInit {
  updateForm: FormGroup;
  errors;

  instruments = Instrument;
  selectedInstrument;

  //Folders step
  selectedFolders = [];
  folders = [];
  addFolderDisabled = false;
  folderStepLoading = false;

  //lists
  desks = [];
  constructor(
    public dialogRef: MatDialogRef<UpdateConfigurationComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private snackbar: MatSnackBar,
    private deskService: DeskService,
    private dealsFolderService: FolderService,
    private folderService: CurveConfigFolderService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  initForm(): void {
    this.updateForm = this.fb.group({
      General: this.fb.group({
        Name: "",
        DeskID: "",
        IsDefault: false,
      }),
      FoldersGroup: this.fb.group({
        Folders: this.fb.array([]),
      }),
      InstrumentsGroup: this.initInstrumentsGroup(),
      DealsGroup: this.fb.group({
        Deals: this.fb.array([]),
      }),
    });
  }

  get Folders() {
    return (this.updateForm.get("FoldersGroup") as FormGroup).controls[
      "Folders"
    ] as FormArray;
  }
  get Deals() {
    return (this.updateForm.get("DealsGroup") as FormGroup).controls[
      "Deals"
    ] as FormArray;
  }

  get Instruments() {
    return this.updateForm.get("InstrumentsGroup") as FormGroup;
  }

  initInstrumentsGroup() {
    return this.fb.array(
      ["BondDeal", "SwapDeal", "FxForwardDeal"].map((i) =>
        this.fb.group({
          Instrument: i,
          InstrumentCurveResult: null,
        })
      )
    );
  }

  getInstrumentConfigs(idx): FormArray {
    return this.Folders.controls[idx]["controls"].InstrumentConfigurations
      .controls as FormArray;
  }

  getInstrumentResultsValue(folderIdx, instrumentIdx) {
    return this.Folders.get(
      `${folderIdx}.InstrumentConfigurations.${instrumentIdx}.InstrumentCurveResult`
    ).value;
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
        this.Folders.push(
          this.fb.group({
            Folders: this.fb.array(
              folders.map((x) => this.fb.control({ selectedFolder: x }))
            ),
            InstrumentConfigurations: this.fb.array(
              instruments.map((instrument) => {
                return this.fb.group({
                  Instrument: instrument,
                  InstrumentCurveResult: this.fb.array([]),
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

  deleteFolder(i) {
    //TODO : add saved folders logic
    this.dialog
      .open(ConfirmationDialogComponent, {
        data: {
          message: "Are you sure you want to delete this folder selection ? ",
        },
      })
      .afterClosed()
      .subscribe((res) => {
        if (res) {
          const folders = this.Folders.value[i].Folders.map(
            (x) => x.selectedFolder
          );
          this.selectedFolders = this.selectedFolders.filter(
            (f) => !folders.map((x) => x.Name).includes(f)
          );
          this.addFolderDisabled =
            this.selectedFolders.length === this.folders.length;
          this.Folders.removeAt(i);
        }
      });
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
        height: "90%",
        disableClose: true,
      })
      .afterClosed()
      .subscribe((res) => {
        this.Deals.push(
          this.fb.group({
            Instrument: [res.instrument],
            Deals: [res.deals],
            InstrumentCurveResult: [],
          })
        );
      });
  }

  OpenInstrumentResultDetails(instrument, folderIdx, InstrumentIdx) {
    this.dialog.open(InstrumentResultsDetailsComponent, {
      data: {
        folders: this.Folders.get(`${folderIdx}.Folders`).value.map(
          (f) => f.selectedFolder
        ),
        results: this.getInstrumentResultsValue(folderIdx, InstrumentIdx),
        instrument,
      },
      width: "80%",
    });
  }

  deleteDealsConfiguration(idx): void {
    this.Deals.removeAt(idx);
  }

  attachResultToInstrumentDialog(instrumentResult, indexes, isDeals) {
    if (isDeals) {
      this.updateForm.get(`DealsGroup.Deals.${indexes.dealsIdx}`).patchValue({
        InstrumentCurveResult: instrumentResult,
      });
    } else {
      const instrumentResults = this.updateForm.get(
        `FoldersGroup.Folders.${indexes.folderIdx}.InstrumentConfigurations.${indexes.instrumentIdx}.InstrumentCurveResult`
      ) as FormArray;
      instrumentResults.push(
        this.fb.group({
          result: instrumentResult,
        })
      );
    }
  }

  OpenInstrumentConfiguration(element, indexes, isDeals, folders, deals): void {
    switch (element.Instrument) {
      case "BondDeal":
        this.dialog
          .open(UpdateBondCurveComponent, {
            data: {
              element: element.InstrumentCurveResult || null,
              update: false,
              folders: folders.map((f) => f.selectedFolder?.Name),
              deals: deals,
              CurveConfigurationType: isDeals ? "DealsIds" : "Folder",
            },
            width: "90%",
          })
          .afterClosed()
          .subscribe((res) => {
            this.attachResultToInstrumentDialog(res, indexes, isDeals);
          });
        break;
      case "SwapDeal":
        this.dialog
          .open(UpdateSwapCurveComponent, {
            data: {
              element: element.InstrumentCurveResult || null,
              update: false,
              folders: folders.map((f) => f.selectedFolder?.Name),
              deals: deals,
              CurveConfigurationType: isDeals ? "DealsIds" : "Folder",
            },
            width: "90%",
          })
          .afterClosed()
          .subscribe((res) => {
            this.attachResultToInstrumentDialog(res, indexes, isDeals);
          });
        break;
      case "FxForwardDeal":
        this.dialog
          .open(UpdateFxforwardCurveTypeComponent, {
            data: {
              element: element.InstrumentCurveResult || null,
              update: false,
              folders: folders.map((f) => f.selectedFolder?.Name),
              deals: deals,
              CurveConfigurationType: isDeals ? "DealsIds" : "Folder",
            },
            width: "90%",
          })
          .afterClosed()
          .subscribe((res) => {
            this.attachResultToInstrumentDialog(res, indexes, isDeals);
          });
        break;
      default:
        break;
    }
  }
}
