import { Component, OnInit, Inject } from "@angular/core";
import { CurveTable } from "src/app/core/models/enums/curve-table.enum";
import { TenorConfigService } from "../../services/tenorconfig.service";
import { Compounding } from "src/app/core/models/enums/compounding.enum";
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"]
})
export class EditComponent implements OnInit {
  compounding = Compounding;
  curveTable = CurveTable;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tenorService: TenorConfigService
  ) {}

  ngOnInit() {}

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit() {
    this._tenorService.Update(this.data.element.ID, this.data).subscribe();
  }
}
