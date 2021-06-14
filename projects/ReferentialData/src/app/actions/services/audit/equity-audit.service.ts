import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { EquityAudit } from "../../models/equity-audit.model";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";

@Injectable({
  providedIn: "root",
})
export class EquityAuditService extends ApiAuditService<EquityAudit> {
  constructor(protected http: HttpClient) {
    super(http);
    this.api_url = environment.REFERENTIAL_API_URL;
  }

  public GetById(id: number): Observable<EquityAudit> {
    return super.get(
      Routes.api_equities_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<EquityAudit[]> {
    return super.getList(
      Routes.api_equities_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_equities_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
