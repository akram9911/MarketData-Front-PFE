import { Component, OnInit, Inject } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { EntityAuditService } from "../../../services/audit/entities-audit.service";
import {
  BasicModelAudit,
  BasicModel,
} from "../../../../common/models/basic-model.model";
import { EntitiesAuditFactory } from "../../../services/audit/entities-audit-factory";
import { EntitiesFactory } from "../../../services/entity-factory";
import { EntityService } from "../../../services/entity.service";

@Component({
  selector: "app-delete",
  templateUrl: "./delete.component.html",
  styleUrls: ["./delete.component.scss"],
})
export class DeleteComponent implements OnInit {
  errors;
  _entityService: EntityService<BasicModel>;
  constructor(
    public dialogRef: MatDialogRef<DeleteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _entityFactory: EntitiesFactory
  ) {}

  ngOnInit() {
    this._entityService = this._entityFactory.Get(this.data.entityType);
  }

  delete() {
    this._entityService.Delete(this.data.element.ID).subscribe(
      (res) => {
        this.dialogRef.close(1);
      },
      (err) => {
        this.errors = err;
      }
    );
  }

  onNoClick(): void {
    this.dialogRef.close();
  }
}
