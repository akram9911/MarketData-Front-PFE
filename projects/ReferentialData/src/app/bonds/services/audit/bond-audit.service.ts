import { Injectable } from "@angular/core";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { BondAudit } from "../../models/bond-audit.model";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class BondAuditService extends ApiAuditService<BondAudit> {
  constructor(protected http: HttpClient) {
    super(http);
    this.api_url = environment.REFERENTIAL_API_URL;
  }

  public GetById(id: number): Observable<BondAudit> {
    return super.get(
      Routes.api_bond_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<BondAudit[]> {
    return super.getList(
      Routes.api_bond_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_bond_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
