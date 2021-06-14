import { Injectable } from "@angular/core";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { BAMCurveAudit } from "../../models/bamcurve-audit.model";
import { HttpClient } from "@angular/common/http";
import * as Routes from "../../../helpers/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";

@Injectable({
  providedIn: "root",
})
export class BAMCurveAuditService extends ApiAuditService<BAMCurveAudit> {
  constructor(protected http: HttpClient) {
    super(http);
    this.api_url = environment.PRICING_URL;
  }

  public GetById(id: number): Observable<BAMCurveAudit> {
    return super.get(
      Routes.api_bamCurves_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<BAMCurveAudit[]> {
    return super.getList(
      Routes.api_bamCurves_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_bamCurves_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
