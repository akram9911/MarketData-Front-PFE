import { Component, OnInit, Inject } from "@angular/core";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { AddComponent } from "src/app/business-modules/pricing-data/funding-curve/components/dialogs/add/add.component";
import { CategoryService } from "../../services/category.service";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  editForm: UntypedFormGroup;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _categoryService: CategoryService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit() {
    this.initForm();
    this.fillForm(this.data.element.Id);
  }

  initForm(): void {
    this.editForm = this.fb.group({
      code: ["", [Validators.required, ServerValidation]],
      name: ["", [Validators.required, ServerValidation]],
    });
  }

  fillForm(id: number): void {
    this._categoryService.GetById(id).subscribe((res) => {
      this.editForm.patchValue({
        code: res.Code,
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
