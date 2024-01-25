import { Injectable } from '@angular/core';
import { ApiAuditService } from 'src/app/core/services/api-audit.service';
import { IndiceAudit } from '../../models/indice-audit.model';
import { HttpClient } from "@angular/common/http";
import { EnvService } from 'src/app/core/services/settings/env.service';
import * as Routes from "../../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IndiceAuditService extends ApiAuditService<IndiceAudit> {

  constructor(protected http: HttpClient, protected env: EnvService) { 
    super(http, env);
    super.loadApiUrlDynamically("referential");
  }
  public GetById(id: number): Observable<IndiceAudit> {
    return super.get(
      Routes.api_indice_prefix + CommonRoutes.api_auditId_suffix + id
    );
  }

  public GetAudit(id: number): Observable<IndiceAudit[]> {
    return super.getList(
      Routes.api_indice_prefix + CommonRoutes.api_audit_suffix + id
    );
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      Routes.api_indice_prefix +
        CommonRoutes.api_audit_suffix +
        Id +
        "/" +
        auditId
    );
  }
}
