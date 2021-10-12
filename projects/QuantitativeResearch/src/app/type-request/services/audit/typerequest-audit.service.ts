import { Injectable } from "@angular/core";
import { environment } from "src/environments/environment";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../common/routes";
import { RequestTypeAudit } from "../../models/requestType-audit.model";
import { Observable } from "rxjs";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { HttpClient } from "@angular/common/http";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class RequestTypeAuditService extends ApiAuditService<RequestTypeAudit> {
  constructor(protected http: HttpClient, protected env : EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("quantitativeresearch");
  }

  public GetById(id: number): Observable<RequestTypeAudit> {
    return super.get(
      Routes.api_type_request_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<RequestTypeAudit[]> {
    return super.getList(
      Routes.api_type_request_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_type_request_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
