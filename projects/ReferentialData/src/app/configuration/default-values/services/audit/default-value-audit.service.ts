import { Injectable } from "@angular/core";
import { extend } from "webdriver-js-extender";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { DefaultValueAudit } from "../../models/audit/default-value-audit.model";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../../common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class DefaultValueAuditService extends ApiAuditService<DefaultValueAudit> {
  constructor(protected http: HttpClient, protected env : EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("referential");
  }

  public GetById(id: number): Observable<DefaultValueAudit> {
    return super.get(
      Routes.api_default_values_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<DefaultValueAudit[]> {
    return super.getList(
      Routes.api_default_values_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_default_values_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
