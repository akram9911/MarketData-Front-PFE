import { Component, OnInit, Inject, EventEmitter, Output } from "@angular/core";
import { MatDialogRef, MatSnackBar, MAT_DIALOG_DATA } from "@angular/material";
import { CategoryService } from "../../services/category.service";
import { FormGroup, FormBuilder, Validators } from "@angular/forms";
import { ServerValidation } from "projects/ReferentialData/src/app/corporate-action/dialogs/add/add.component";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { Category } from '../../models/category.model';
import { DocumentationCategoriesComponent } from '../../documentation-categories.component';

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: FormGroup;
  errors;
  @Output() saveEvent = new EventEmitter<any>();
  documentationCategoriesComponent:DocumentationCategoriesComponent;
  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _categoryService: CategoryService,
    private fb: FormBuilder,
    private _snackBar: MatSnackBar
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

  showNotification(message) {
    this._snackBar.open(message, "Ok", {
      duration: 3000
    });
  }

  submit(): void {
    this._categoryService.Add(this.addForm.value).subscribe(
      (res) => {
        this.onNoClick();
        this.showNotification("succeeds");
        this.saveEvent.emit(this.documentationCategoriesComponent.ngOnInit());
      },
      (err) => {
        this.errors = err;
        this.onNoClick();
        this.showNotification("Error");
      }
    );
  }
}