import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { TransactionCurveService } from "../../../services/transaction-curve.service";
import { IntraDay } from "../../../../components/common/models/intraday.model";
import { EndOfDay } from "../../../../components/common/models/endofday.model";
import { TransactionCurve } from "../../../models/transactional-curve.model";
import { IntradayService } from "../../../../components/common/services/intraday.service";
import { EndOfDayService } from "../../../../components/common/services/endofday.service";
import {
  InternalCurveType,
  InternalCurveTypeMap,
} from "../../../../components/common/enums.enum";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent implements OnInit {
  selectedEntity: any;
  errors;

  internalCurve = InternalCurveType;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _intraService: IntradayService,
    private _endService: EndOfDayService,
    private _transactionService: TransactionCurveService
  ) {}

  ngOnInit() {
    if (this.data.moroccanCurve) {
      this._transactionService.GetById(this.data.element.ID).subscribe(
        (res) => {
          this.selectedEntity = res;
        },
        (err) => {
          this.errors = err;
        }
      );
    } else {
      if (this.data.instrumentTemplate == "IntraDay") {
        this._intraService.GetById(this.data.element.ID).subscribe(
          (res) => {
            this.selectedEntity = res;
          },
          (err) => {
            this.errors = err;
          }
        );
      } else {
        this._endService.GetById(this.data.element.ID).subscribe(
          (res) => {
            this.selectedEntity = res;
          },
          (err) => {
            this.errors = err;
          }
        );
      }
    }
  }
}
