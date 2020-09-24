import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { ServerValidation } from 'projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { VersionService } from '../../service/version.service';
import { AddComponent } from '../add/add.component';

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent implements OnInit {

  editForm: FormGroup;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _categoryService: VersionService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.initForm();
    this.fillForm(this.data.element.Id);
  }

  initForm(): void {
    this.editForm = this.fb.group({
      //code: ["", [Validators.required, ServerValidation]],
      name: ["", [Validators.required, ServerValidation]],
    });
  }

  fillForm(id: number): void {
    this._categoryService.GetById(id).subscribe((res) => {
      this.editForm.patchValue({
        //code: res.Code,
        name: res.Name,
      });
    });
  }

  onNoClick() {
    this.dialogRef.close(null);
  }

  submit(): void {
    this._categoryService
      .Update(this.data.element.Id, this.editForm.value)
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Element modifié avec succès",
          });
        },
        (err) => {
          this.errors = err;
        }
      );
  }
}
