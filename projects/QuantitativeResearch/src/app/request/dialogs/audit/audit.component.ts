import { Component, OnInit, Inject, ViewChild } from "@angular/core";
import { RequestAuditService } from "../../services/audit/request-audit.service";
import { RequestAudit } from "../../models/request-audit.model";
import { RequestTypeService } from "../../../type-request/services/requestType.service";
import { AuthenticationService } from "src/app/auth/services/authentication.service";
import { SecurityClaim } from "projects/Security/src/app/security-claims/models/security-claim.model";
import { SecurityClaimData } from "projects/Security/src/app/security-claims/models/security-claim-data.model";
import * as Strings from "../../../_helpers/helpers";
import { MatLegacyDialogRef as MatDialogRef, MAT_LEGACY_DIALOG_DATA as MAT_DIALOG_DATA } from "@angular/material/legacy-dialog";
import { MatLegacyPaginator as MatPaginator } from "@angular/material/legacy-paginator";
import { MatSort } from "@angular/material/sort";
import { MatLegacyTableDataSource as MatTableDataSource } from "@angular/material/legacy-table";

@Component({
  selector: "app-audit",
  templateUrl: "./audit.component.html",
  styleUrls: ["./audit.component.scss"],
})
export class AuditComponent implements OnInit {
  displayedColumns: string[] = [];

  dataSource: MatTableDataSource<RequestAudit>;
  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort: MatSort;
  show = false;
  claims: SecurityClaim[] = [];
  claimsData: SecurityClaimData = null;

  constructor(
    public dialogRef: MatDialogRef<AuditComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private _requestAuditService: RequestAuditService,
    private _authService: AuthenticationService,
    private _typeRequestService: RequestTypeService
  ) {}

  ngOnInit() {
    if (this._authService.currentUserValue) {
      this.claims = this._authService.currentUserValue.claims;
    }
    this.claimsData = this.claims
      .find((x) => x.Datas.find((y) => y.Key === Strings.Role))
      .Datas.find((res) => res.Key === Strings.Role);
    this.listAudit();
  }

  listAudit() {
    this._requestAuditService
      .GetAudit(this.data.element.ID)
      .subscribe((data) => {
        this.dataSource = new MatTableDataSource(data);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;

        this.show = !this.show;
        this.displayedColumns = [
          "RequestAuditID",
          "ID",
          "RowVersion",
          "CreatedOn",
          "CreatedDate",
          "AuditOperation",
          "UserName",
          "Title",
          "Subject",
          "EmergencyLevelID",
          "DirectionID",
          "RequestTypeID",
          "AgentID",
          "ProjectID",
          "StatusID",
          "QuantitativeResearchTypeID",
          "ProjectTypeID",
          "Operations",
        ];
      });
  }

  Restore(element: RequestAudit) {
    this._requestAuditService
      .Restore(element.ID, element.RequestAuditID)
      .subscribe((res) => {
        this.dialogRef.close(1);
      });
  }

  minifyString(str: string) {
    if (str.length > 30) {
      return str.slice(0, 25) + " ...";
    }
    return str;
  }

  escapeBreakline(str: string) {
    if (str.includes("\n")) {
      return str.split("\n").join("<br />");
    } else {
      return str;
    }
  }
}
