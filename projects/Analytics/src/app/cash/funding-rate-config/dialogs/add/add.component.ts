import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Folder } from "projects/Deals/src/app/common/basic.model";
import { FolderService } from "projects/Deals/src/app/common/basic.service";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import {
  CashCurrencyEnum,
  TmpReference,
} from "../../models/funding-rate-config.model";
import { FundingRateConfigService } from "../../services/funding-rate-config.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: FormGroup;
  errors;

  folders: Folder[] = [];
  currencies = CashCurrencyEnum;
  tmpReferences = TmpReference;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fundingRateConfigService: FundingRateConfigService,
    private folderService: FolderService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
  }

  fillLists(): void {
    this.folderService.getAll().subscribe((res) => {
      this.folders = res;
    });
  }

  initForm(): void {
    this.addForm = this.fb.group({
      TmpReference: ["", [Validators.required]],
      Spread: [, [Validators.required]],
      Currency: [, [Validators.required]],
      Folder: [, [Validators.required]],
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
