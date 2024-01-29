import { Injectable } from "@angular/core";
import { FundingCurveAuditUSD } from "../../models/fundingcurveaudit";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import * as CommonRoutes from "src/app/core/common/routes";
import * as Routes from "../../../components/common/routes";
import { environment } from "src/environments/environment";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable()
export class FundingCurveUSDAuditService extends ApiAuditService<FundingCurveAuditUSD> {
  constructor(protected http: HttpClient, protected env: EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<FundingCurveAuditUSD> {
    return super.get(
      Routes.api_fundingCurveUSD_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<FundingCurveAuditUSD[]> {
    return super.getList(
      Routes.api_fundingCurveUSD_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_fundingCurveUSD_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
