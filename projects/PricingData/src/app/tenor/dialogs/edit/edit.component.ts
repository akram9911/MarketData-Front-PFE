import { Component, OnInit, Inject } from "@angular/core";
import { TenorService } from "../../services/tenor.service";
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { TenorUnit } from "src/app/core/models/enums/tenor-units.enum";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"]
})
export class EditComponent implements OnInit {
  tenorUnits = TenorUnit;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tenorService: TenorService
  ) {}

  ngOnInit() {}

  onNoClick(): void {
    this.dialogRef.close();
  }

  submit() {
    this._tenorService.Update(this.data.element.ID, this.data).subscribe();
  }
}
