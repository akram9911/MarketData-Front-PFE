import { Injectable } from "@angular/core";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { TenorConfigAudit } from "../../models/tenorconfig-audit.model";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../components/common/routes";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class TenorConfigAuditService extends ApiAuditService<TenorConfigAudit> {
  constructor(protected http: HttpClient, protected env: EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<TenorConfigAudit> {
    return super.get(
      Routes.api_tenorConfig_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<TenorConfigAudit[]> {
    return super.getList(
      Routes.api_tenorConfig_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_tenorConfig_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
