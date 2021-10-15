import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { environment } from "src/environments/environment";
import { FixingConfigRicAudit } from "../../models/audit/fixing-config-ric-audit.model";
import * as CommonRoutes from "src/app/core/common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FixingConfigRicAuditService extends ApiAuditService<FixingConfigRicAudit> {
  constructor(protected http: HttpClient, protected env : EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetById(id: number): Observable<FixingConfigRicAudit> {
    return super.get("/Fixings/" + CommonRoutes.api_auditId_suffix + id);
  }

  public GetAudit(id: number): Observable<FixingConfigRicAudit[]> {
    return super.getList("/Fixings/" + CommonRoutes.api_audit_suffix + id);
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      "/Fixings/" + CommonRoutes.api_audit_suffix + Id + "/" + auditId
    );
  }
}
