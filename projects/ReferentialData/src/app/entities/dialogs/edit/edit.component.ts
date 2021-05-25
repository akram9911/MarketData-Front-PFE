import { Component, OnInit, Inject } from "@angular/core";
import { MatDialogRef, MAT_DIALOG_DATA } from "@angular/material/dialog";
import { EntityService } from "../../services/entity.service";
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
  selector: "app-edit",
  templateUrl: "./edit.component.html",
  styleUrls: ["./edit.component.scss"],
})
export class EditComponent implements OnInit {
  _entityElement;
  errors;
  entityTypes = EntityType;
  entityTypesMap = EntityTypeMap;

  _entityService: EntityService<any>;

  constructor(
    public dialogRef: MatDialogRef<EditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _entityFactory: EntitiesFactory
  ) {}

  ngOnInit() {
    this._entityService = this._entityFactory.Get(this.data.entityType);
    this._entityElement = this.data.element;
  }

  submit() {
    this._entityService
      .Update(this.data.element.ID, this._entityElement)
      .subscribe(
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
