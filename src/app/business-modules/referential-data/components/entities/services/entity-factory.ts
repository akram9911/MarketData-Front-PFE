import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { DatePipe } from "@angular/common";
import {
  IssuerService,
  GuarantorService,
  CentralizingAgentService,EconomicAgentService
} from "./entity.service";
import { EntityType } from "../../../common/enums/entity-type.enum";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class EntitiesFactory {
  constructor(
    protected env: EnvService,
    private _http: HttpClient,
    private _datePipe: DatePipe
  ) {}

  public Get(entity: EntityType) {
    switch (entity) {
      case EntityType.Issuer:
        return new IssuerService(this._http, this._datePipe, this.env);
      case EntityType.Guarantor:
        return new GuarantorService(this._http, this._datePipe, this.env);
      case EntityType.CentralizingAgent:
        return new CentralizingAgentService(
          this._http,
          this._datePipe,
          this.env
        );
      case EntityType.EconomicAgent:
        return new EconomicAgentService(
          this._http,
          this._datePipe,
          this.env
        );
      default:
        return null;
    }
  }
}
