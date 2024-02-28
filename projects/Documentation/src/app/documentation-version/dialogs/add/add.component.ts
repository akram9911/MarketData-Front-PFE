import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { DocumentService } from "../../../client-documentation/services/document.service";
import { VersionService } from "../../service/version.service";
import { Document } from "../../../client-documentation/models/document.model";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: UntypedFormGroup;
  errors;
  documents: Document[] = [];
  private _destroyed$ = new Subject();

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _versionService: VersionService,
    private _documentService: DocumentService,
    private fb: UntypedFormBuilder,
    private _snackBar: MatSnackBar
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

  showNotification(message) {
    this._snackBar.open(message, "Ok", {
      duration: 3000,
    });
  }

  submit(): void {
    this._versionService.Add(this.addForm.value).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
          message: "Version created !",
        });
      },
      (err) => {
        this.errors = err;
      }
    );
  }
}
