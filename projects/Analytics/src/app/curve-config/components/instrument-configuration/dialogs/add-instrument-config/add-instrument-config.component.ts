import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { BondService } from "projects/Deals/src/app/bonds/services/bond.service";
import {
  CounterPartyService,
  CurrenciesService,
  DealStatusService,
  DealTypeService,
  FolderService,
} from "projects/Deals/src/app/common/basic.service";
import { FxForwardService } from "projects/Deals/src/app/fxforwards/services/fxforward.service";
import { SwapDealService } from "projects/Deals/src/app/swaps/services/swap.service";
import { forkJoin, Observable } from "rxjs";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { InstrumentConfigurationType } from "../../../../common/enums";
import { PricingConfigurationService } from "../../../../services/pricing-configuration.service";
import { CurveConfigFolderService } from "../../../../services/curve-config-folder.service";
import { DeskService } from "../../../../services/desk.service";
import {
  Instrument,
  InstrumentConfiguration,
} from "../../models/instrument-configuration.model";
import { InstrumentConfigurationService } from "../../services/instrument-configuration.service";

@Component({
  selector: "app-add-instrument-config",
  templateUrl: "./add-instrument-config.component.html",
  styleUrls: ["./add-instrument-config.component.scss"],
})
export class AddInstrumentConfigComponent implements OnInit {
  addForm: UntypedFormGroup;
  errors;

  desks = [];
  configs = [];
  folders = [];
  instruments = Instrument;
  types = InstrumentConfigurationType;

  dealSelection = false;
  selectedDeals = [];

  initialDeals = [];

  constructor(
    public dialogRef: MatDialogRef<AddInstrumentConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: UntypedFormBuilder,
    private deskService: DeskService,
    private configService: PricingConfigurationService,
    private folderService: CurveConfigFolderService,
    private instrumentConfigService: InstrumentConfigurationService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
    if (
      this.data.update &&
      this.data.element.CurveConfigurationType == "DealsIds"
    ) {
      this.initialDeals = this.data.element.DealConfigs.map((x) => x.DealID);
      this.dealSelection = true;
      this.addForm.get("FolderID").disable();
    }
  }

  initForm(): void {
    // console.log(this.data);
    this.addForm = this.fb.group({
      Name: [this.data.element?.Name || ""],
      FolderID: [this.data.element?.FolderID],
      DeskID: [this.data.element?.DeskID],
      Instrument: [this.data.element?.Instrument],
      ConfigID: [this.data.element?.ConfigID],
      IsDefault: [this.data.element?.IsDefault || false],
      CurveConfigurationType: [this.data.element?.CurveConfigurationType],
    });

    this.addForm.get("CurveConfigurationType").valueChanges.subscribe((v) => {
      if (v == "Folder") {
        this.addForm.get("FolderID").enable();
        this.dealSelection = false;
      } else if (v === "DealsIds") {
        this.addForm.get("FolderID").disable();
        this.dealSelection = true;
      }
    });
  }

  fillLists(): void {
    this.deskService.GetAll().subscribe(
      (res) => (this.desks = res),
      (err) => (this.errors = err)
    );
    this.configService.GetAll().subscribe(
      (res) => (this.configs = res),
      (err) => (this.errors = err)
    );
    this.folderService.GetAll().subscribe(
      (res) => (this.folders = res),
      (err) => (this.errors = err)
    );
  }

  submit(): void {
    if (this.addForm.valid) {
      let obs: Observable<InstrumentConfiguration>;
      if (this.data.update) {
        obs = this.instrumentConfigService.Update(
          this.data.element.ID,
          this.addForm.getRawValue()
        );
      } else {
        obs = this.instrumentConfigService.Add(this.addForm.getRawValue());
      }

      obs.subscribe(
        (res) => {
          if (this.dealSelection) {
            this.instrumentConfigService
              .AttachDeals(res.ID, this.selectedDeals)
              .subscribe(
                (res) => {
                  this.dialogRef.close({
                    status: DialogResponseStatus.Success,
                  } as DialogResponse);
                },
                (err) => {
                  this.errors = err;
                }
              );
          } else {
            this.dialogRef.close({
              status: DialogResponseStatus.Success,
            } as DialogResponse);
          }
        },
        (err) => {
          this.errors = err;
        }
      );
    }
  }

  onNoClick(): void {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
    });
  }
}
