import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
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

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent extends TerminateComponent implements OnInit {
  detailedOpcvm: Opcvm;
  opcvmLinks: OpcvmComposition[] = [];
  opcvmLinkType = OpcvmCompositionType;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _opcvmService: OpcvmService,
    private _opcvmCompositionService: OpcvmCompositionService
  ) {
    super();
  }

  ngOnInit() {
    this._opcvmService.GetById(this.data.ID).subscribe((res) => {
      this.detailedOpcvm = res;
    });

    this._opcvmCompositionService
      .GetByOpcvmId(this.data.ID)
      .subscribe((res) => {
        this.opcvmLinks = res;
      });
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
