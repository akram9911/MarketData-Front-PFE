import { Injectable } from "@angular/core";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { HttpClient } from "@angular/common/http";
import { RequestAudit } from "../../models/request-audit.model";
import { environment } from "src/environments/environment";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../common/routes";

import { Observable } from "rxjs";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class RequestAuditService extends ApiAuditService<RequestAudit> {
  constructor(protected http: HttpClient, protected env : EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }
  public GetById(id: number): Observable<RequestAudit> {
    return super.get(
      Routes.api_requests_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<RequestAudit[]> {
    return super.getList(
      Routes.api_requests_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_requests_prefix + CommonRoutes.api_audit_suffix + Id + "/" + auditId
    );
  }
}
