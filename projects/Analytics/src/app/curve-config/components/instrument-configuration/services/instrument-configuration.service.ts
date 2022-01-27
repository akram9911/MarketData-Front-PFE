import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import { InstrumentConfiguration } from "../models/instrument-configuration.model";
import Routes from "../../../common/routes";
@Injectable({
  providedIn: "root",
})
export class InstrumentConfigurationService extends ApiService<InstrumentConfiguration> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<InstrumentConfiguration> {
    return super.get(Routes.api_instrument_configuration_prefix + id);
  }

  public GetAll(): Observable<InstrumentConfiguration[]> {
    return super.getList(Routes.api_instrument_configuration_prefix);
  }

  public Add(model): Observable<InstrumentConfiguration> {
    return this.post(Routes.api_instrument_configuration_prefix, model);
  }

  public Update(id: number, model: InstrumentConfiguration): Observable<any> {
    return this.put(Routes.api_instrument_configuration_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_instrument_configuration_prefix + id);
  }

  public AttachDeals(instrumentId, dealsIds: number[]): Observable<any> {
    return this.put(
      Routes.api_instrument_configuration_prefix + "?id=" + instrumentId,
      dealsIds
    );
  }
}
