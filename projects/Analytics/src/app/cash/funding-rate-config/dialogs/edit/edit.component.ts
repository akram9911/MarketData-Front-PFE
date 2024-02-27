import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { Folder } from "projects/Deals/src/app/common/basic.model";
import { FolderService } from "projects/Deals/src/app/common/basic.service";
import { FixingService } from "src/app/business-modules/market-data/configuration/services/fixing/fixing.service";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import {
  CashCurrencyEnum,
  DayCountConvention,
  TmpReference,
} from "../../models/funding-rate-config.model";
import { FundingRateConfigService } from "../../services/funding-rate-config.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  editForm: UntypedFormGroup;
  errors;

  folders: Folder[] = [];
  currencies = CashCurrencyEnum;
  tmpReferences = TmpReference;
  dayCount = DayCountConvention;

  fixings = [];

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fundingRateConfigService: FundingRateConfigService,
    private folderService: FolderService,
    private fb: UntypedFormBuilder,
    private fixingService: FixingService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  fillLists(): void {
    this.folderService.getAll().subscribe((res) => {
      this.folders = res;
    });
    this.fixingService.GetAll().subscribe(
      (res) => {
        this.fixings = res;
      },
      (err) => {
        this.fixings = [];
      }
    );
  }

  initForm(): void {
    this.editForm = this.fb.group({
      TmpReference: [this.data.TmpReference, [Validators.required]],
      Spread: [this.data.Spread, [Validators.required]],
      Currency: [this.data.Currency, [Validators.required]],
      Folder: [this.data.Folder, [Validators.required]],
      DayCountConvention: [this.data.DayCountConvention, [Validators.required]],
      Fixing: [
        {
          value: this.data.Fixing,
          disabled: this.data.TmpReference !== "Fixing",
        },
      ],
      IsIntraDayTemplate: [
        {
          value: this.data.IsIntraDayTemplate,
          disabled: this.data.TmpReference !== "Fixing",
        },
      ],
    });

    this.editForm.get("TmpReference").valueChanges.subscribe((ref) => {
      if (ref === "Fixing") {
        this.editForm.get("Fixing").enable();
        this.editForm.get("IsIntraDayTemplate").enable();
      } else {
        this.editForm.patchValue({
          Fixing: "",
          IsIntraDayTemplate: false,
        });
        this.editForm.get("Fixing").disable();
        this.editForm.get("IsIntraDayTemplate").disable();
      }
    });
  }

  submit() {
    // console.log(this.data);
    if (this.editForm.valid) {
      this.fundingRateConfigService
        .Edit(this.editForm.value, this.data.ID)
        .subscribe(
          (res) => {
            this.dialogRef.close({
              message: "Config has been successfully edited !",
              status: DialogResponseStatus.Success,
            } as DialogResponse);
          },
          (err) => {
            this.errors = err;
          },
          () => {}
        );
    }
  }

  onNoClick() {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
    } as DialogResponse);
  }
}
