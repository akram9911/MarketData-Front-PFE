import { Inject, Injectable } from "@angular/core";
import { ApiAuditService } from "src/app/core/services/api-audit.service";
import { HttpClient } from "@angular/common/http";
import { environment } from "src/environments/environment";
import { Observable } from "rxjs";
import {
  BasicModelAudit,
  BasicModel,
} from "../../../common/models/basic-model.model";
import {
  Issuer,
  Guarantor,
  CentralizingAgent,
  IssuerAudit,
  GuarantorAudit,
  CentralizingAgentAudit,
} from "../../../common/models/common-models.model";
import * as Routes from "../../../common/routes";
import * as CommonRoutes from "src/app/core/common/routes";
import { EnvService } from "src/app/core/services/settings/env.service";
@Injectable()
export class EntityAuditService<T> extends ApiAuditService<T> {
  endpoint = "";
  constructor(protected http: HttpClient, protected env: EnvService, @Inject("endpoint") endpoint: string) {
    super(http, env);
    this.loadApiUrlDynamically("referential");
    this.endpoint = endpoint;
  }

  public GetById(id: number): Observable<T> {
    return super.get(this.endpoint + CommonRoutes.api_audit_suffix + id);
  }

  public GetAudit(id: number): Observable<T[]> {
    return super.getList(this.endpoint + CommonRoutes.api_audit_suffix + id);
  }

  public Restore(Id: number, auditId: number): Observable<any> {
    return super.put(
      this.endpoint + CommonRoutes.api_audit_suffix + Id + "/" + auditId
    );
  }
}

@Injectable({
  providedIn: "root",
})
export class IssuerAuditService extends EntityAuditService<IssuerAudit> {
  constructor(protected http: HttpClient , protected env: EnvService) {
    super(http, env , Routes.api_issuer_prefix);
  }
}

@Injectable({
  providedIn: "root",
})
export class GuarantorAuditService extends EntityAuditService<GuarantorAudit> {
  constructor(protected http: HttpClient, protected env: EnvService) {
    super(http, env, Routes.api_guarantor_prefix);
  }
}

@Injectable({
  providedIn: "root",
})
export class CentralizingAgentAuditService extends EntityAuditService<CentralizingAgentAudit> {
  constructor(protected http: HttpClient, protected env: EnvService) {
    super(http, env, Routes.api_centralizing_agent_prefix);
  }
}
