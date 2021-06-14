import {
  IssuerAuditService,
  GuarantorAuditService,
  CentralizingAgentAuditService,
} from "./entities-audit.service";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { EntityType } from "../../../common/enums/entity-type.enum";

@Injectable({
  providedIn: "root",
})
export class EntitiesAuditFactory {
  constructor(private _http: HttpClient) {}

  public GetAudit(entity: EntityType) {
    switch (entity) {
      case EntityType.Issuer:
        return new IssuerAuditService(this._http);
      case EntityType.Guarantor:
        return new GuarantorAuditService(this._http);
      case EntityType.CentralizingAgent:
        return new CentralizingAgentAuditService(this._http);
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
