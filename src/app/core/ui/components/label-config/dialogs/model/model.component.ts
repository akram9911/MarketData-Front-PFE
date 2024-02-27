import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacySnackBar as MatSnackBar } from "@angular/material/legacy-snack-bar";
import {
  NOTIFICATION_ADDED_ELEMENT,
  NOTIFICATION_DELETED_ELEMENT,
} from "src/app/core/ui/helpers/notification-messages";
import { BaseModel } from "../../models/label-config.model";
import { LabelConfigService } from "../../services/label-config.service";
import { BaseModelService } from "../../services/model.service";

@Component({
  selector: "app-model",
  templateUrl: "./model.component.html",
  styleUrls: ["./model.component.scss"],
})
export class BaseModelComponent implements OnInit {
  models: BaseModel[] = [];
  addForm: UntypedFormGroup;
  errors;
  constructor(
    public dialogRef: MatDialogRef<BaseModelComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private modelService: BaseModelService,
    private labelService: LabelConfigService,
    private fb: UntypedFormBuilder,
    private _snackbar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getAll();
    this.modelService.setAPIUrl(this.data.project);
    this.labelService.setAPIUrl(this.data.project);
  }

  initForm(): void {
    this.addForm = this.fb.group({
      Name: ["", [Validators.required]],
      Description: ["", []],
    });
  }

  getAll(): void {
    this.modelService.GetAll().subscribe(
      (res) => {
        this.models = res;
      },
      (err) => {
        console.log(err);
        this.models = [];
      }
    );
  }

  submit(): void {
    if (this.addForm.valid) {
      this.modelService.Add( this.addForm.value).subscribe(
        (res) => {
          this._snackbar.open(NOTIFICATION_ADDED_ELEMENT, "Ok", {
            duration: 3000,
          });
          this.getAll();
        },
        (err) => {
          this.errors = err;
        }
      );
    }
  }

  Delete(config: BaseModel) {
    this.modelService.Delete(config.ID).subscribe((res) => {
      this._snackbar.open(NOTIFICATION_DELETED_ELEMENT, "Ok", {
        duration: 3000,
      });
      this.getAll();
    });
  }

  generateLabels(entity ) {
    this.labelService.GetProperties(entity.Name).subscribe((res) => {
      res.map((prop) => {
        this.labelService
          .Add({
            DisplayName: prop,
            Group: "General",
            Name: prop,
            BaseModelId: entity.ID,
            IsChecked: true,
          })
          .subscribe((d) => {
            console.log(prop + " has been saved !");
          });
      });
    });
  }
}
