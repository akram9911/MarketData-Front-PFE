import { Component, OnInit, Inject } from "@angular/core";
import { TagService } from "../../service/tag.service";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { AddComponent } from "src/app/business-modules/pricing-data/components/funding-curve/dialogs/add/add.component";
import { ServerValidation } from "src/app/business-modules/referential-data/components/corporate-action/dialogs/add/add.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  editForm: FormGroup;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tagService: TagService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.initForm();
    this.fillForm(this.data.element.Id);
  }

  initForm(): void {
    this.editForm = this.fb.group({
      name: ["", [Validators.required, ServerValidation]],
    });
  }

  fillForm(id: number): void {
    this._tagService.GetById(id).subscribe((res) => {
      this.editForm.patchValue({
        name: res.Name,
      });
    });
  }

  onNoClick() {
    this.dialogRef.close(null);
  }

  submit(): void {
    this._tagService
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
