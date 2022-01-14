import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import Routes from "../../../common/routes";
import { CurveTypeConfig } from "../models/curve-type-config.model";

@Injectable({
  providedIn: "root",
})
export class CurveTypeConfigService extends ApiService<CurveTypeConfig> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<CurveTypeConfig> {
    return super.get(Routes.api_curve_type_config_prefix + id);
  }

  public GetAll(): Observable<CurveTypeConfig[]> {
    return super.getList(Routes.api_curve_type_config_prefix);
  }

  public Add(model): Observable<CurveTypeConfig> {
    return this.post(Routes.api_curve_type_config_prefix, model);
  }

  public Update(id: number, model: CurveTypeConfig): Observable<any> {
    return this.put(Routes.api_curve_type_config_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_curve_type_config_prefix + id);
  }
}
