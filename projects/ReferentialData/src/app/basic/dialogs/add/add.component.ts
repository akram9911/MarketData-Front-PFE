import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { BasicServiceFactory } from "../../services/basic-factory";
import { BasicService } from "../../services/basic.service";
import { BasicModel } from "../../../common/models/basic-model.model";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent extends TerminateComponent implements OnInit {
  _basicService: BasicService;
  _basicElement: BasicModel;
  errors;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _serviceFactory: BasicServiceFactory
  ) {
    super();
  }

  ngOnInit() {
    this._basicService = this._serviceFactory.Get(this.data.type);
    this._basicElement = new BasicModel();
  }

  submit() {
    this._basicService
      .Add(this._basicElement)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Elément créé avec succès",
          });
        },
        (err) => {
          this.errors = err;
        }
      );
  }

  onNoClick() {
    this.dialogRef.close(null);
  }
}
