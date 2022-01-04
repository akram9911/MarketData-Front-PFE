import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";

@Component({
  selector: "app-update-common",
  templateUrl: "./update-common.component.html",
  styleUrls: ["./update-common.component.scss"],
})
export class UpdateCommonComponent implements OnInit {
  errors;
  name;
  constructor(
    public dialogRef: MatDialogRef<UpdateCommonComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    this.name = this.data?.element.Name || "";
  }


  submit(): void {}

  onNoClick() : void {
    this.dialogRef.close()
  }
}
