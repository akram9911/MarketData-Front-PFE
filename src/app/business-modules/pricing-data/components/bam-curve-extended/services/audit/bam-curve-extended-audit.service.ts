import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiAuditService } from 'src/app/core/services/api-audit.service';
import { environment } from 'src/environments/environment';
import { BamCurveExtendedAudit } from '../../models/bam-curve-extended-audit.model';
import * as Routes from '../../../../common/routes';
import * as CommonRoutes from 'src/app/core/common/routes';
import { HttpClient } from '@angular/common/http';
import { EnvService } from 'src/app/core/services/settings/env.service';

@Injectable({
  providedIn: 'root'
})
export class BamCurveExtendedAuditService extends ApiAuditService<BamCurveExtendedAudit> {

  constructor(protected http: HttpClient, protected env: EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<BamCurveExtendedAudit> {
    return super.get(
      Routes.api_bamCurveExtended_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<BamCurveExtendedAudit[]> {
    return super.getList(
      Routes.api_bamCurveExtended_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_bamCurveExtended_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
