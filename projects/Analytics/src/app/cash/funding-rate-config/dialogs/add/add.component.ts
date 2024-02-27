import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { Folder } from "projects/Deals/src/app/common/basic.model";
import { FolderService } from "projects/Deals/src/app/common/basic.service";
import { FixingService } from "src/app/business-modules/market-data/configuration/services/fixing/fixing.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import {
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
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: UntypedFormGroup;
  errors;

  folders: Folder[] = [];
  currencies = CashCurrencyEnum;
  tmpReferences = TmpReference;
  dayCount = DayCountConvention;

  fixings = [];

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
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
    this.addForm = this.fb.group({
      TmpReference: ["", [Validators.required]],
      Spread: [, [Validators.required]],
      Currency: [, [Validators.required]],
      Folder: [, [Validators.required]],
      DayCountConvention: [, [Validators.required]],
      Fixing: [{ value: "", disabled: true }],
      IsIntraDayTemplate: [{ value: false, disabled: true }],
    });

    this.addForm.get("TmpReference").valueChanges.subscribe((ref) => {
      if (ref === "Fixing") {
        this.addForm.get("Fixing").enable();
        this.addForm.get("IsIntraDayTemplate").enable();
      } else {
        this.addForm.patchValue({
          Fixing: "",
          IsIntraDayTemplate: false,
        });
        this.addForm.get("Fixing").disable();
        this.addForm.get("IsIntraDayTemplate").disable();
      }
    });
  }

  submit() {
    if (this.addForm.valid) {
      this.fundingRateConfigService.Add(this.addForm.value).subscribe(
        (res) => {
          this.dialogRef.close({
            message: "Config has been successfully added !",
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
