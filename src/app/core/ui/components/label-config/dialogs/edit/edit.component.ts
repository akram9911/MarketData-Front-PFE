import { Component, Inject, OnInit } from "@angular/core";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { BaseModel, LabelConfig } from "../../models/label-config.model";
import { LabelConfigService } from "../../services/label-config.service";
import { BaseModelService } from "../../services/model.service";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  editForm: UntypedFormGroup;
  labelConfig: LabelConfig;
  errors;

  models: BaseModel[] = [];

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private labelService: LabelConfigService,
    private modelService: BaseModelService,
    private fb: UntypedFormBuilder
  ) {}

  ngOnInit(): void {
    this.labelConfig = { ...this.data.element } as LabelConfig;
    this.initForm();
    this.fillLists();
    this.modelService.setAPIUrl(this.data.project);
  }

  initForm(): void {
    this.editForm = this.fb.group({
      Name: [this.labelConfig.Name, [Validators.required]],
      DisplayName: [this.labelConfig.DisplayName, [Validators.required]],
      Group: [this.labelConfig.Group, [Validators.required]],
      IsChecked: [this.labelConfig.IsChecked, [Validators.required]],
      BaseModelId: [this.labelConfig.BaseModelId, [Validators.required]],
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
    if (this.editForm.valid) {
      this.labelService
        .Edit(
          this.labelConfig.ID,
          this.editForm.value as LabelConfig
        )
        .subscribe(
          (res) => {
            this.dialogRef.close({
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
