import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { CurveTenorConfig } from "../models/curve-tenor-config.model";
import Routes from "../../../common/routes";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class CurveTenorConfigService extends ApiService<CurveTenorConfig> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<CurveTenorConfig> {
    return super.get(Routes.api_curve_tenor_config_prefix + id);
  }

  public GetAll(): Observable<CurveTenorConfig[]> {
    return super.getList(Routes.api_curve_tenor_config_prefix);
  }

  public Add(model): Observable<CurveTenorConfig> {
    return this.post(Routes.api_curve_tenor_config_prefix, model);
  }

  public Update(id: number, model: CurveTenorConfig): Observable<any> {
    return this.put(Routes.api_curve_tenor_config_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_curve_tenor_config_prefix + id);
  }

  public UpdateTenorConfigs(id: number, tenorConfigIds): Observable<any> {
    return this.put(
      `${Routes.api_curve_tenor_config_prefix}?id=${id}`,
      tenorConfigIds
    );
  }
}
