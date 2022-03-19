import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { LabelConfigService } from "../label-config/services/label-config.service";

export class ExportDialogConfig {
  Title: string;
  FieldGroups: FieldGroup[];
  Criteria: any;
  $Service: any;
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

  constructor(
    public dialogRef: MatDialogRef<ExportDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ExportDialogConfig,
    private _fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.Config = { ...this.data };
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
      this.Config.FieldGroups.map((x) => {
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
