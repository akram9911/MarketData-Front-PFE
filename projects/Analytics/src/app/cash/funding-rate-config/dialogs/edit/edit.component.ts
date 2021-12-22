import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Folder } from 'projects/Deals/src/app/common/basic.model';
import { FolderService } from 'projects/Deals/src/app/common/basic.service';
import { DialogResponse, DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { CashCurrencyEnum, TmpReference } from '../../models/funding-rate-config.model';
import { FundingRateConfigService } from '../../services/funding-rate-config.service';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent implements OnInit {
  editForm: FormGroup;
  errors;

  folders: Folder[] = [];
  currencies = CashCurrencyEnum;
  tmpReferences = TmpReference;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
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
    this.editForm = this.fb.group({
      TmpReference: [this.data.TmpReference, [Validators.required]],
      Spread: [this.data.Spread, [Validators.required]],
      Currency: [this.data.Currency, [Validators.required]],
      Folder: [this.data.Folder, [Validators.required]],
    });
  }

  submit() {
    console.log(this.data)
    if (this.editForm.valid) {
      this.fundingRateConfigService.Edit(this.editForm.value, this.data.ID).subscribe(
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
