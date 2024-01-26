import { Injectable } from "@angular/core";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { TransactionCurveSourceApiAudit } from "../../models/audit/curve-source-api-audit.model";
import * as Routes from "../../../components/helpers/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class CurveSourceApiAuditService extends ApiAuditService<TransactionCurveSourceApiAudit> {
  constructor(protected http: HttpClient, protected env: EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("marketdata");
  }

  public GetById(id: number): Observable<TransactionCurveSourceApiAudit> {
    return super.get(
      Routes.api_curve_source_api_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<TransactionCurveSourceApiAudit[]> {
    return super.getList(
      Routes.api_curve_source_api_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_curve_source_api_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
