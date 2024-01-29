import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Tenor } from "../../models/tenor.model";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { TenorAudit } from "../../models/tenor-audit.model";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../components/common/routes";
import { environment } from "src/environments/environment";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class TenorAuditService extends ApiAuditService<TenorAudit> {
  constructor(protected http: HttpClient, protected env: EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<TenorAudit> {
    return super.get(
      Routes.api_tenor_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<TenorAudit[]> {
    return super.getList(
      Routes.api_tenor_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_tenor_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
