import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { Observable } from "rxjs";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
import { DividendeAudit } from "../../models/dividende-audit.model";

@Injectable({
  providedIn: "root",
})
export class DividendeAuditService extends ApiAuditService<DividendeAudit> {
  constructor(protected http: HttpClient, protected env: EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetById(id: number): Observable<DividendeAudit> {
    return super.get(
      Routes.api_dividende_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<DividendeAudit[]> {
    return super.getList(
      Routes.api_dividende_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_dividende_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
