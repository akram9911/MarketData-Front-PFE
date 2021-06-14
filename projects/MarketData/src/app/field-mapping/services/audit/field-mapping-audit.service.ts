import { Injectable } from "@angular/core";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { DssFieldAudit } from "../../models/audit/field-mapping-audit.model";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../helpers/routes";

@Injectable({
  providedIn: "root",
})
export class FieldMappingAuditService extends ApiAuditService<DssFieldAudit> {
  constructor(protected http: HttpClient) {
    super(http);
    this.api_url = environment.MARKET_API_URL;
  }

  public GetById(id: number): Observable<DssFieldAudit> {
    return super.get(
      Routes.api_dssfield_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<DssFieldAudit[]> {
    return super.getList(
      Routes.api_dssfield_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_dssfield_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
