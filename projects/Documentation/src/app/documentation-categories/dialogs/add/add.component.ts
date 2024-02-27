import { Component, OnInit, Inject, EventEmitter, Output } from "@angular/core";
import { CategoryService } from "../../services/category.service";
import { UntypedFormGroup, UntypedFormBuilder, Validators } from "@angular/forms";
import { ServerValidation } from "src/app/core/forms/validators/custom-validators";import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { Category } from "../../models/category.model";
import { DocumentationCategoriesComponent } from "../../documentation-categories.component";
import { DocumentService } from "../../../client-documentation/services/document.service";
import { DocumentContentDto } from "../../../client-documentation/models/document-content-dto.model";
import { VersionService } from "../../../documentation-version/service/version.service";
import { Resources } from "../../../helpers/resources";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: UntypedFormGroup;
  errors;
  @Output() saveEvent = new EventEmitter<any>();
  documentationCategoriesComponent: DocumentationCategoriesComponent;
  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _categoryService: CategoryService,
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
      code: ["", [Validators.required, ServerValidation]],
      name: ["", [Validators.required, ServerValidation]],
      description: ["", [Validators.required, ServerValidation]],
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
    this._categoryService.Add(this.addForm.value).subscribe(
      (res) => {
        this._documentService
          .Add({
            CategoryId: res.Id,
            Order: 0,
            IsDraft: false,
            ParentId: null,
          })
          .subscribe((resultDocument) => {
            this._versionService
              .Add({ Name: res.Code + " version" })
              .subscribe((resultVersion) => {
                this._documentService
                  .AddContent(
                    this.getValueContentFromForm(
                      resultDocument.Id,
                      resultVersion.Id
                    )
                  )
                  .subscribe((resultContent) => {
                    this.dialogRef.close({
                      status: DialogResponseStatus.Success,
                      message: "Category created !",
                      id: res.Id,
                    });
                  });
              });
          });
      },
      (err) => {
        this.errors = err;
        this.onNoClick();
        this.showNotification("Error");
      }
    );
  }

  getValueContentFromForm(
    documentId: number,
    versionId: number
  ): DocumentContentDto {
    return new DocumentContentDto({
      DocumentId: documentId,
      VersionId: versionId,
      Title: this.addForm.value.name,
      Content:
        "<h3> Description de la Category : </h3> <br/>" +
        this.addForm.value.description,
      IsActiveContent: true,
      Order: 0,
    });
  }
}
