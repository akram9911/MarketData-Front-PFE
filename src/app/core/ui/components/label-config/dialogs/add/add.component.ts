import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { LabelConfig, BaseModel } from "../../models/label-config.model";
import { LabelConfigService } from "../../services/label-config.service";
import { BaseModelService } from "../../services/model.service";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  addForm: UntypedFormGroup;
  errors;

  models: BaseModel[] = [];

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private labelService: LabelConfigService,
    private modelService: BaseModelService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.fillLists();
    this.modelService.setAPIUrl(this.data.project);
  }

  initForm(): void {
    this.addForm = this.fb.group({
      Name: ["", [Validators.required]],
      DisplayName: ["", [Validators.required]],
      Group: ["", [Validators.required]],
      IsChecked: [false, [Validators.required]],
      BaseModelId: ["", [Validators.required]],
    });
  }
  fillLists(): void {
    this.modelService.GetAll().subscribe(
      (res) => {
        this.models = res;
      },
      (err) => {
        console.log(err);
      }
    );
  }

  submit() {
    if (this.addForm.valid) {
      this.labelService
        .Add( this.addForm.value as LabelConfig)
        .subscribe(
          (res) => {
            this.dialogRef.close({
              message: "Config has been successfully added !",
              status: DialogResponseStatus.Success,
            } as DialogResponse);
          },
          (err) => {
            this.errors = err;
          },
          () => {}
        );
    }
  }

  onNoClick() {
    this.dialogRef.close({
      status: DialogResponseStatus.Cancel,
    } as DialogResponse);
  }
}
