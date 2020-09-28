import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { ServerValidation } from 'projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { DocumentService } from '../../../client-documentation/services/document.service';
import { VersionService } from '../../service/version.service';
import { Document } from "../../../client-documentation/models/document.model";

@Component({
  selector: 'app-add',
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddComponent implements OnInit {
  addForm: FormGroup;
  errors;
  documents: Document[] = [];
  private _destroyed$ = new Subject();

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _versionService: VersionService,
    private _documentService: DocumentService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.initForm();
    this.documentsLists();
  }

  initForm(): void {
    this.addForm = this.fb.group({
      documentId: ["", [Validators.required, ServerValidation]],
      name: ["", [Validators.required, ServerValidation]],
    });
  }

  documentsLists(): void {
    this._documentService
      .GetAll()
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.documents = res;
        },
        (err) => {
          console.log("Error loading documets !");
        }
      );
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
