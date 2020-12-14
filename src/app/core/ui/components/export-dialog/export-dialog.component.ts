import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";

export class ExportDialogConfig {
  Title: string;
  FieldGroups: FieldGroup[];
  Criteria: any;
  $Service: any;
}

export class Field {
  Label: string;
  FieldName: string;
  IsChecked: boolean = false;
}

export class FieldGroup {
  Label: string;
  GroupName: string;
  SubGroups: FieldSubGroup[] = [];
}

export class FieldSubGroup{
  Label : string;
  Fields : Field[]= [];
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
    private _fb: FormBuilder
  ) {}

  ngOnInit(): void {
    console.log(this.data)
    this.Config = { ...this.data };
  }

  submit() {
    this.dialogRef.close( this.Config.FieldGroups.map((x) => {
      let obj = {};
      obj[x.GroupName] = x.SubGroups.map(grp => {
        return grp.Fields.filter((x) => x.IsChecked).map(
          (x) => x.FieldName
        );
      })[0]
      return obj;
    }));
  }

  onNoClick(): void {
    this.dialogRef.close();
  }

}
