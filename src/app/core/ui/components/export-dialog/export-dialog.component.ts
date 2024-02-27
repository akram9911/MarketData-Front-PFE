import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, UntypedFormBuilder } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { forkJoin } from "rxjs";
import { LabelConfigService } from "../label-config/services/label-config.service";

export class ExportDialogConfig {
  Title: string;
  FieldGroups: FieldGroup[];
  Criteria: any;
  $Service: any;
  project;
  automaticPropertiesLoading: boolean = false;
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
    private _fb: UntypedFormBuilder,
    private labelService: LabelConfigService
  ) {}

  ngOnInit(): void {
    this.Config = { ...this.data };
    this.labelService.setAPIUrl(this.data.project);
    this.getConfigs();
  }

  getConfigs()
  {
    if (
      this.Config.FieldGroups.length > 0 &&
      !this.Config.automaticPropertiesLoading
    ) {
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
    } else if (
      this.Config.FieldGroups.length > 0 &&
      this.Config.automaticPropertiesLoading
    ) {
      this.loading = true;
      this.Config.FieldGroups.map((grp, index) => {
        this.labelService.GetProperties(grp.SubGroups[0].Label).subscribe((props) => {
          this.groupedConfigs.push({
            Label: grp.Label,
            GroupName: grp.GroupName,
            SubGroups: [
              {
                Label: grp.SubGroups[0].Label,
                Fields: props.map((p) => {
                  return { Label: p, FieldName: p, IsChecked: true };
                }),
                SubModel: "",
                LastCheckedState: false,
              },
            ],
            LastCheckedState: false,
          });

          this.loading = index === this.Config.FieldGroups.length + 1;
        });
      });
    }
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

  groupLabels(baseModel: string, subModel: string = "") {
    if (baseModel != "") {

      const groups = this.configs
        .filter(
          (x) =>
            (x.BaseModel.Name == baseModel ||
              x.BaseModel.Description === subModel) ||
            ""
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
