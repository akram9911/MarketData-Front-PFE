import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { ApiService } from "src/app/core/services/api.service";
import { TenorConfig } from "../models/curve-tenor-config.model";
import Routes from "../../../common/routes";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class TenorConfigService extends ApiService<TenorConfig> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<TenorConfig> {
    return super.get(Routes.api_tenor_config_prefix + id);
  }

  public GetAll(): Observable<TenorConfig[]> {
    return super.getList(Routes.api_tenor_config_prefix);
  }

  public Add(model): Observable<TenorConfig> {
    return this.post(Routes.api_tenor_config_prefix, model);
  }

  public Update(id: number, model: any): Observable<any> {
    return this.put(Routes.api_tenor_config_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_tenor_config_prefix + id);
  }
}
