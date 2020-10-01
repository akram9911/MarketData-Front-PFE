import { Component, OnInit, Inject } from "@angular/core";
import { BasicServiceFactory } from "../../services/basic-factory";
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { BasicService } from "../../services/basic.service";
import { BasicModel } from "../../../common/models/basic-model.model";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent extends TerminateComponent implements OnInit {
  _basicElement;
  _basicService: BasicService;
  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _serviceFactory: BasicServiceFactory
  ) {
    super();
  }

  ngOnInit() {
    this._basicService = this._serviceFactory.Get(this.data.type);
    this._basicElement = new BasicModel();
    this._basicService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this._basicElement = res;
      });
  }

  submit() {
    this._basicService
      .Update(this._basicElement.ID, this._basicElement)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Elément modifié avec succès",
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
