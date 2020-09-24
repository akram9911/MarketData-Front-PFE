import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { ServerValidation } from 'projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { VersionService } from '../../service/version.service';

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent implements OnInit {
  addForm: FormGroup;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _versionService: VersionService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.initForm();
  }

  initForm(): void {
    this.addForm = this.fb.group({
      code: ["", [Validators.required, ServerValidation]],
      name: ["", [Validators.required, ServerValidation]],
    });
  }

  onNoClick(){
    this.dialogRef.close(null);
  }

  submit(): void {
    this._versionService.Add(this.addForm.value).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
          message: "Elément créé avec succès",
        });
      },
      (err) => {
        this.errors = err;
      }
    );
  }
}
