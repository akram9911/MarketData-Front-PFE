import { Component, OnInit, Inject } from "@angular/core";
import { EntityService } from "../../services/entity.service";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { BasicModel } from "../../../common/models/basic-model.model";
import { Issuer } from "../../../common/models/common-models.model";
import { EntitiesFactory } from "../../services/entity-factory";
import {
  EntityType,
  EntityTypeMap,
} from "../../../common/enums/entity-type.enum";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";

@Component({
  selector: "app-add",
  templateUrl: "./add.component.html",
  styleUrls: ["./add.component.scss"],
})
export class AddComponent implements OnInit {
  _entityElement;
  errors;
  entityTypes = EntityType;
  entityTypesMap = EntityTypeMap;

  _entityService: EntityService<any>;

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _entityFactory: EntitiesFactory
  ) {}

  ngOnInit() {
    this._entityService = this._entityFactory.Get(this.data.entityType);
    if (this.data.entityType == EntityType.Issuer) {
      this._entityElement = new Issuer();
    } else {
      this._entityElement = new BasicModel();
    }
  }

  submit() {
    this._entityService.Add(this._entityElement).subscribe(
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

  onNoClick() {
    this.dialogRef.close();
  }
}
