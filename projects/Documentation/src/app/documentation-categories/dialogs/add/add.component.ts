import { Component, OnInit, Inject } from "@angular/core";
import { CategoryService } from "../../services/category.service";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: FormGroup;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _categoryService: CategoryService,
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
    this._categoryService.Add(this.addForm.value).subscribe(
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
