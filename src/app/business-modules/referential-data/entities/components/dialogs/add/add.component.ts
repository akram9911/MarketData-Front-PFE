import { Component, OnInit, Inject } from "@angular/core";
import { EconomicAgentService, EntityService } from "../../../services/entity.service";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { BasicModel } from "../../../../common/models/basic-model.model";
import { Issuer } from "../../../../common/models/common-models.model";
import { EntitiesFactory } from "../../../services/entity-factory";
import {
  EntityType,
  EntityTypeMap,
} from "../../../../common/enums/entity-type.enum";
import {
  DialogResponse,
  DialogResponseStatus,
} from "src/app/core/ui/models/dialog-response.model";
import { SectorsService } from "../../../../basic/services/basic.service";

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

  sectors = []
  economicAgents = []

  constructor(
    public dialogRef: MatDialogRef<AddComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _entityFactory: EntitiesFactory,
    private sectorService : SectorsService,
    private economicAgentService : EconomicAgentService
  ) {}

  ngOnInit() {

    this._entityService = this._entityFactory.Get(this.data.entityType);
    if (this.data.entityType == EntityType.Issuer) {
      this.fillLists()
      this._entityElement = new Issuer();
    } else {
      this._entityElement = new BasicModel();
    }
  }

  fillLists(){
    this.sectorService.getAll().subscribe(res => {
       this.sectors = res
    },err => {
      this.sectors = []
    })
    this.economicAgentService.GetAll().subscribe(res => {
       this.economicAgents = res
    },err => {
      this.economicAgents = []
    })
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
