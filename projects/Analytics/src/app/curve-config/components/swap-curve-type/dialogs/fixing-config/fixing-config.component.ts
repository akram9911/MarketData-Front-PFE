import { Component, Inject, OnInit } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { FixingService } from "../../../../services/fixing.service";

@Component({
  selector: "app-fixing-config",
  templateUrl: "./fixing-config.component.html",
  styleUrls: ["./fixing-config.component.scss"],
})
export class FixingConfigComponent implements OnInit {
  fixings = [];
  selectedFixings = []

  errors

  constructor(
    public dialogRef: MatDialogRef<FixingConfigComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fixingService: FixingService
  ) {}

  ngOnInit(): void {
    this.fillLists();
  }

  fillLists(): void {
    this.fixingService.GetAll().subscribe(
      (res) => {
        this.fixings = res;
      },
      (err) => (this.fixings = [])
    );
  }

  submit(): void {}
}
