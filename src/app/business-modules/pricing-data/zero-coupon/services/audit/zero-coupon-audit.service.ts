import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiAuditService } from 'src/app/core/services/api-audit.service';
import { environment } from 'src/environments/environment';
import { ZeroCouponAudit } from '../../models/zero-coupon-audit.model';
import * as CommonRoutes from 'src/app/core/common/routes';
import * as Routes from '../../../components/common/routes';
import { EnvService } from 'src/app/core/services/settings/env.service';

@Injectable({
  providedIn: 'root'
})
export class ZeroCouponAuditService extends ApiAuditService<ZeroCouponAudit>{

  constructor(protected http: HttpClient, protected env: EnvService) {
    super(http, env);
    super.loadApiUrlDynamically("pricingdata");
  }

  public GetById(id: number): Observable<ZeroCouponAudit> {
    return super.get(
      Routes.api_zeroCoupon_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<ZeroCouponAudit[]> {
    return super.getList(
      Routes.api_zeroCoupon_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_zeroCoupon_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
