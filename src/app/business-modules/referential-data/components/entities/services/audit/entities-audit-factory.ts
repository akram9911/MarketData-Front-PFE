import {
  IssuerAuditService,
  GuarantorAuditService,
  CentralizingAgentAuditService,
} from "./entities-audit.service";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { EntityType } from "../../../../common/enums/entity-type.enum";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class EntitiesAuditFactory {
  constructor(private _http: HttpClient, protected env: EnvService) {}

  public GetAudit(entity: EntityType) {
    switch (entity) {
      case EntityType.Issuer:
        return new IssuerAuditService(this._http, this.env);
      case EntityType.Guarantor:
        return new GuarantorAuditService(this._http, this.env);
      case EntityType.CentralizingAgent:
        return new CentralizingAgentAuditService(this._http, this.env);
      default:
        return null;
    }
  }

  public GetAuditID(entity: EntityType) {
    switch (entity) {
      case EntityType.Issuer:
        return "IssuerAuditID";
      case EntityType.Guarantor:
        return "GuarantorAuditID";
      case EntityType.CentralizingAgent:
        return "CentralizingAgentAuditID";
      default:
        return null;
    }
  }
}
