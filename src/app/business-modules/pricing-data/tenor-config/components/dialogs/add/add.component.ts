import { Component, OnInit, Inject } from "@angular/core";
import { TenorConfigService } from "../../../services/tenorconfig.service";
import { TenorConfig } from "../../../models/tenorconfig.model";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Compounding } from "../../../../components/common/enums/compounding.enum";
import { CurveTable } from "../../../../components/common/enums/curve-table.enum";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { TenorService } from "../../../../components/tenor/services/tenor.service";
import { Tenor } from "../../../../components/tenor/models/tenor.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  // the new model to be added
  t: TenorConfig = null;
  compounding = Compounding;
  curveTable = CurveTable;
  errors;

  tenors: Tenor[] = [];

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _tenorConfigService: TenorConfigService,
    private _tenorService: TenorService
  ) {}

  ngOnInit() {
    this.t = new TenorConfig();
    this.fillLists();
  }

  fillLists(): void {
    this._tenorService.GetAll().subscribe(
      (res) => {
        this.tenors = res;
      },
      (err) => {
        this.tenors = [];
        this.errors = err;
      }
    );
  }

  onNoClick() {
    this.dialogRef.close();
  }

  submit() {
    this._tenorConfigService.Add(this.t).subscribe(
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
