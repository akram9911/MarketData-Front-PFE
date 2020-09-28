import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material';
import { ServerValidation } from 'projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DialogResponseStatus } from 'src/app/core/ui/models/dialog-response.model';
import { DocumentService } from '../../../client-documentation/services/document.service';
import { VersionService } from '../../service/version.service';
import { AddComponent } from '../add/add.component';
import { Document } from "../../../client-documentation/models/document.model";

@Component({
  selector: 'app-edit',
  templateUrl: './edit.component.html',
  styleUrls: ['./edit.component.scss']
})
export class EditComponent implements OnInit {

  editForm: FormGroup;
  errors;
  documents: Document[] = [];
  private _destroyed$ = new Subject();

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _VersionService: VersionService,
    private _documentService: DocumentService,
    private fb: FormBuilder
  ) {}

  ngOnInit() {
    this.initForm();
    this.documentsLists();
    this.fillForm(this.data.element.Id);
  }

  initForm(): void {
    this.editForm = this.fb.group({
      documentId: ["", [Validators.required, ServerValidation,]],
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
  fillForm(id: number): void {
    this._VersionService.GetById(id).subscribe((res) => {
      this.editForm.patchValue({
        documentId:res.DocumentID,
        name: res.Name,
      });
    });
  }

  onNoClick() {
    this.dialogRef.close(null);
  }

  submit(): void {
    if(this.data.element.Name !=  this.editForm.value.name){
      this._VersionService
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
    }else{
      this.dialogRef.close({
        status: DialogResponseStatus.Info,
        message: "Element n'est pas ete modifié",
      });
    }
    
  }
}
