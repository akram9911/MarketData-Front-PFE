import { Component, OnInit, Inject } from "@angular/core";
import { TagService } from "../../service/tag.service";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: UntypedFormGroup;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tagService: TagService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit() {
    this.initForm();
  }

  initForm(): void {
    this.addForm = this.fb.group({
      name: ["", [Validators.required, ServerValidation]],
    });
  }

  onNoClick() {
    this.dialogRef.close(null);
  }

  submit(): void {
    this._tagService.Add(this.addForm.value).subscribe(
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
