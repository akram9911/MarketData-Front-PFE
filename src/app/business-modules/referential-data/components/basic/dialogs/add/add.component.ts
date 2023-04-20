import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { BasicServiceFactory, BasicTypes } from "../../services/basic-factory";
import { BasicService, BondSubClassService } from "../../services/basic.service";
import { BasicModel } from "../../../common/models/basic-model.model";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { BondSubClass } from "../../../common/models/common-models.model";

export const ASSETSUBCLASS_CATEGORIES  = ['Bond', 'Equity','OPCVM']
@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent extends TerminateComponent implements OnInit {
  _basicService: BasicService;
  _basicElement;
  basicTypes = BasicTypes;
  errors;

  categories = ASSETSUBCLASS_CATEGORIES


  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _serviceFactory: BasicServiceFactory,
    private _bondSubClassService: BondSubClassService
  ) {
    super();
  }

  ngOnInit() {
    if(this.data.type === this.basicTypes.BondSubClass){
      this._basicElement = new BondSubClass()
    }else{
      this._basicService = this._serviceFactory.Get(this.data.type);
      this._basicElement = new BasicModel();
    }
  }

  submit() {
    if(this.data.type === this.basicTypes.BondSubClass){
      this._bondSubClassService
      .Add(this._basicElement as BondSubClass)
      .pipe(takeUntil(this._destroyed$))
      .subscribe(
        (res) => {
          this.dialogRef.close({
            status: DialogResponseStatus.Success,
            message: "Elément créé avec succès",
          });
        },
        (err) => {
          this.errors = err.message;
        }
      );
    }else{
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
          this.errors = err.message;
        }
      );
    }

  }

  onNoClick() {
    this.dialogRef.close(null);
  }
}
