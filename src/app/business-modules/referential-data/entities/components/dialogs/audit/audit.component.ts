import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import { EntityAuditService } from "../../../services/audit/entities-audit.service";
import { BasicModelAudit } from "../../../../common/models/basic-model.model";
import { EntitiesAuditFactory } from "../../../services/audit/entities-audit-factory";
import {
  EntityType,
  EntityTypeMap,
} from "../../../../common/enums/entity-type.enum";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";
import { MatSort } from "@angular/material/sort";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent implements OnInit {
  displayedColumns: string[] = [];
  dataSource: MatTableDataSource<any>;
  @ViewChild(MatSort, { static: true }) sort: MatSort;

  entityTypes = EntityType;
  entityTypesMap = EntityTypeMap;

  _auditService: EntityAuditService<BasicModelAudit>;
  auditID: string;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _auditFactory: EntitiesAuditFactory
  ) {}

  ngOnInit() {
    this._auditService = this._auditFactory.GetAudit(this.data.entityType);
    this.auditID = this._auditFactory.GetAuditID(this.data.entityType);
    this._auditService.GetAudit(this.data.element.ID).subscribe(
      (res) => {
        this.dataSource = new MatTableDataSource(res);
        this.displayedColumns = BasicModelAudit.describe(res[0]);
        this.dataSource.sort = this.sort;
        this.displayedColumns.push("Operations");
      },
      (err) => {
        this.dataSource = new MatTableDataSource([]);
      }
    );
  }

  Restore(element) {
    this._auditService
      .Restore(this.data.element.ID, element[this.auditID])
      .subscribe(
        (res) => {
          this.dialogRef.close(1);
        },
        (err) => {
          this.dialogRef.close(-1);
        }
      );
  }
}
