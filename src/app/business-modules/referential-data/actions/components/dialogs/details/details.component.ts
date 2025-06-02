import { Component, OnInit, Inject } from "@angular/core";
import { EquityService } from "../../../services/equity.service";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { Equity } from "../../../models/equity.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { EquityTermSheet } from "../../../models/equity-term-sheet.model";
import * as saveAs from "file-saver";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent extends TerminateComponent implements OnInit {
  detailedAction: Equity;
  forValidate: boolean;
  errors: any;

  termsheets: EquityTermSheet[] = [];

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _equityService: EquityService
  ) {
    super();
  }

  ngOnInit() {
    this.detailedAction = new Equity();
    this._equityService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this.detailedAction = res;
      });
    if (this.data.forValidate) {
      this.forValidate = true;
    } else {
      this.forValidate = false;
    }

    this._equityService
      .getTermsheets(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.termsheets = res;
        },
        (err) => {
          this.termsheets = [];
        }
      );
  }

  Download(file, filename) {
    const byteCharacters = atob(file);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray]);
    saveAs(blob, filename);
  }

  onNoClick() {
    this.dialogRef.close();
  }

  onValidate(){
    this._equityService
    .validateStatus(this.data.element.ID)
    .pipe(takeUntil(this._destroyed$))
    .subscribe(
      (res) => {
        this.dialogRef.close({
          status: DialogResponseStatus.Success,
        } as DialogResponse);
      },
      (err) => {
        this.errors = err.message;
      }
    );
  }
  flattenErrors(obj) {
    return Object.keys(obj).map((x) => obj[x]);
  }
}
