import { Component, OnInit, Inject } from "@angular/core";
import { BasicServiceFactory, BasicTypes } from "../../services/basic-factory";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { BasicService, BondSubClassService } from "../../services/basic.service";
import { BasicModel } from "../../../common/models/basic-model.model";
import { DialogResponseStatus } from "src/app/core/ui/models/dialog-response.model";
import { TerminateComponent } from "src/app/core/ui/components/terminate/terminate.component";
import { takeUntil } from "rxjs/operators";
import { BondSubClass } from "../../../common/models/common-models.model";
import { ASSETSUBCLASS_CATEGORIES } from "../add/add.component";

@Component({
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent extends TerminateComponent implements OnInit {
  _basicElement : any;
  _basicService: BasicService;
  basicTypes = BasicTypes;
  categories = ASSETSUBCLASS_CATEGORIES
  errors;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _serviceFactory: BasicServiceFactory,
    private _bondSubClassService : BondSubClassService
  ) {
    super();
  }

  ngOnInit() {
    if (this.data.type === this.basicTypes.BondSubClass) {
      this._bondSubClassService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this._basicElement = res;
        console.log(this._basicElement)
      });
    } else {
      this._basicService = this._serviceFactory.Get(this.data.type);
      this._basicService
      .GetById(this.data.element.ID)
      .pipe(takeUntil(this._destroyed$))
      .subscribe((res) => {
        this._basicElement = res;
      });
    }

  }

  submit() {
    if (this.data.type === this.basicTypes.BondSubClass) {
      this._bondSubClassService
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
          this.errors = err.message;
        }
      );
    }else{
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
          this.errors = err.message;
        }
      );
    }

  }

  onNoClick() {
    this.dialogRef.close(null);
  }
}
