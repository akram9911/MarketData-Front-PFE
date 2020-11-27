import { Component, Inject, OnInit } from "@angular/core";
import { FormArray, FormBuilder } from "@angular/forms";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material";

export class ExportDialogConfig {
  Title: string;
  FieldsNames: Field[];
  Criteria: any;
  $Service: any;
}

export class Field {
  Label: string;
  FieldName: string;
  IsChecked: boolean = false;
}

@Component({
  selector: "app-export-dialog",
  templateUrl: "./export-dialog.component.html",
  styleUrls: ["./export-dialog.component.scss"],
})
export class ExportDialogComponent implements OnInit {
  selectedFields;
  FieldsForm;

  constructor(
    public dialogRef: MatDialogRef<ExportDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ExportDialogConfig,
    private _fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.selectedFields = this.data.FieldsNames;
  }


  submit() {

    this.dialogRef.close(this.selectedFields.filter(x => x.IsChecked  ).map(x => x.FieldName))
  }
}
