import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { SpecificConfig } from "../models/specific-config.model";
import Routes from "../../../common/routes";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class SpecificConfigService extends ApiService<SpecificConfig> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<SpecificConfig> {
    return super.get(Routes.api_specific_config_prefix + id);
  }

  public GetAll(): Observable<SpecificConfig[]> {
    return super.getList(Routes.api_specific_config_prefix);
  }

  public Add(model): Observable<SpecificConfig> {
    return this.post(Routes.api_specific_config_prefix, model);
  }

  public Update(id: number, model: SpecificConfig): Observable<any> {
    return this.put(Routes.api_specific_config_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_specific_config_prefix + id);
  }
}
