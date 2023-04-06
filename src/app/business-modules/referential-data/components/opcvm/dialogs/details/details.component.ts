import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { OpcvmService } from "../../services/opcvm.service";
import { Opcvm } from "../../models/opcvm.model";

@Component({
  selector: "app-details",
  templateUrl: "./details.component.html",
  styleUrls: ["./details.component.scss"],
})
export class DetailsComponent extends TerminateComponent implements OnInit {
  detailedOpcvm: Opcvm;

  constructor(
    public dialogRef: MatDialogRef<DetailsComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _opcvmService: OpcvmService
  ) {
    super();
  }

  ngOnInit() {
    this._opcvmService
      .GetById(this.data.ID)
      .subscribe((res) => {
        this.detailedOpcvm = res;
      });
  }

  onNoClick() {
    this.dialogRef.close();
  }
}
