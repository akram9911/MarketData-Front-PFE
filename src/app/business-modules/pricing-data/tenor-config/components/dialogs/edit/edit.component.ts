import { Component, OnInit, Inject } from "@angular/core";
import { TenorConfigService } from "../../../services/tenorconfig.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { Compounding } from "../../../../common/enums/compounding.enum";
import { CurveTable } from "../../../../common/enums/curve-table.enum";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  compounding = Compounding;
  curveTable = CurveTable;

  errors;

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
    this._tenorService.Update(this.data.element.ID, this.data).subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
        } as DialogResponse);
      },
      (err) => {
        this.errors = err;
      }
    );
  }
}
