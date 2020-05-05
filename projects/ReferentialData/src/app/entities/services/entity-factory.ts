import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EntityType } from 'src/app/core/models/enums/entity-type.enum';
import { DatePipe } from '@angular/common';
import { IssuerService, GuarantorService, CentralizingAgentService } from './entity.service';

@Injectable({
  providedIn: "root"
})
export class EntitiesFactory {
  constructor(private _http: HttpClient, private _datePipe : DatePipe) {}

  public Get(entity: EntityType) {
    switch (entity) {
      case EntityType.Issuer:
        return new IssuerService(this._http,this._datePipe);
      case EntityType.Guarantor:
        return new GuarantorService(this._http,this._datePipe);
      case EntityType.CentralizingAgent:
        return new CentralizingAgentService(this._http,this._datePipe);
      default:
        return null;
    }
  }
}
