import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { LabelConfigService } from "../label-config/services/label-config.service";

export class ExportDialogConfig {
  Title: string;
  FieldGroups: FieldGroup[];
  Criteria: any;
  $Service: any;
  project;
}

export class Field {
  Label: string;
  FieldName: string;
  IsChecked = false;
}

export class FieldGroup {
  Label: string;
  GroupName: string;
  SubGroups: FieldSubGroup[] = [];
  LastCheckedState = false;
}

export class FieldSubGroup {
  Label: string;
  Fields: Field[] = [];
  SubModel: string;
  LastCheckedState = false;
}

export const FIELDSNAMELIST_SUFFIX = "FieldsNameList";

@Component({
  selector: "app-export-dialog",
  templateUrl: "./export-dialog.component.html",
  styleUrls: ["./export-dialog.component.scss"],
})
export class ExportDialogComponent implements OnInit {
  selectedFields;
  Config: ExportDialogConfig;
  fieldGroups: FieldGroup[] = [];
  FieldsForm;

  loading = false;
  configs = [];
  groupedConfigs = [];

  constructor(
    public dialogRef: MatDialogRef<ExportDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ExportDialogConfig,
    private _fb: FormBuilder,
    private labelService: LabelConfigService
  ) {}

  ngOnInit(): void {
    this.Config = { ...this.data };
    this.labelService.setAPIUrl(this.data.project);
    this.getConfigs();
  }

  getConfigs() {
    this.loading = true;
    this.labelService.GetAll().subscribe(
      (res) => {
        this.configs = res;
        this.groupConfigs();
        this.loading = false;
      },
      (err) => {
        this.configs = [];
        this.loading = false;
      }
    );
  }

  groupConfigs() {
    this.Config.FieldGroups.map((g) => {
      this.groupedConfigs.push({
        ...g,
        SubGroups:
          g.SubGroups.length > 0
            ? this.groupLabels(g.SubGroups[0]?.Label, g.SubGroups[0]?.SubModel)
            : [],
      });
    });
  }

  groupLabels(baseModel: string, subModel: string = null) {
    console.log(this.configs
      .filter(
        (x) =>
          x.BaseModel.Name == baseModel &&
          x.BaseModel.Description === subModel
      ))
      console.log(baseModel)
      console.log(subModel)
    if (baseModel != "") {
      const groups = this.configs
        .filter(
          (x) =>
            x.BaseModel.Name == baseModel &&
            x.BaseModel.Description === subModel
        )
        .reduce((groups, curr) => {
          if (!groups[curr.Group]) {
            groups[curr.Group] = {
              Label: curr.Group,
              Fields: [],
            };
          }
          groups[curr.Group].Fields.push({
            FieldName: curr.Name,
            Label: curr.DisplayName,
            IsChecked: curr.IsChecked,
          } as Field);
          return groups;
        }, []);

      return Object.keys(groups).map((group) => {
        return {
          Label: group,
          Fields: groups[group].Fields,
        };
      });
    }
  }

  toggleSubgroup(subgrp: FieldSubGroup) {
    subgrp.LastCheckedState = !subgrp.LastCheckedState;
    subgrp.Fields.forEach((x) => {
      x.IsChecked = subgrp.LastCheckedState;
    });
  }

  toggleGroup($event, grp: FieldGroup) {
    $event.stopPropagation();
    grp.LastCheckedState = !grp.LastCheckedState;
    grp.SubGroups.forEach((subg) => {
      subg.Fields.forEach((x) => {
        x.IsChecked = grp.LastCheckedState;
      });
    });
  }

  submit() {
    this.dialogRef.close(
      this.groupedConfigs.map((x) => {
        const obj = {};
        const arr = x.SubGroups.map((grp) => {
          return grp.Fields.filter((x) => x.IsChecked).map((x) => x.FieldName);
        });

        obj[x.GroupName] = [].concat(...arr);
        return obj;
      })
    );
  }

  onNoClick(): void {
    this.dialogRef.close(null);
  }
}
