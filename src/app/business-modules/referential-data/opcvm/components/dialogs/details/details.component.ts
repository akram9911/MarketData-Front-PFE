import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef as MatDialogRef, MAT_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/dialog";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { OpcvmService } from "../../../services/opcvm.service";
import {
  Opcvm,
  OpcvmComposition,
  OpcvmCompositionType,
  OpcvmCompositionTypeMap,
} from "../../../models/opcvm.model";
import { OpcvmCompositionService } from "../../../services/opcvm-composition.service";
import { OpcvmComponent } from "../../opcvm.component";
import { DialogResponse, DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { OpcvmTermSheet } from "../../../models/opcvm-term-sheet.model";
import * as saveAs from "file-saver";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent extends TerminateComponent implements OnInit {
  detailedOpcvm: Opcvm;
  opcvmLinks: OpcvmComposition[] = [];
  opcvmLinkType = OpcvmCompositionType;
  forValidate: boolean;
  errors: any;

  termsheets: OpcvmTermSheet[] = [];

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _opcvmService: OpcvmService,
    private _opcvmCompositionService: OpcvmCompositionService
  ) {
    super();
  }

  ngOnInit() {
    this._opcvmService.GetById(this.data.element.ID).subscribe((res) => {
      this.detailedOpcvm = res;
    });

    this._opcvmCompositionService
      .GetByOpcvmId(this.data.element.ID)
      .subscribe((res) => {
        this.opcvmLinks = res;
      });
    if (this.data.forValidate) {
      this.forValidate = true;
    } else {
      this.forValidate = false;
    }

    this._opcvmService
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
    this._opcvmService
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
