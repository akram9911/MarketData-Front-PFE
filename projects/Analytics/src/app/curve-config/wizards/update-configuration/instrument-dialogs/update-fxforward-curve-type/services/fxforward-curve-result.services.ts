import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { FxForwardCurveResult } from "../models/fxforward-curve-result.model";
import Routes from "../../../../../common/routes";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FxForwardCurveResultService extends ApiService<FxForwardCurveResult> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<FxForwardCurveResult> {
    return super.get(Routes.api_fxforward_curve_type_config_prefix + id);
  }

  public GetAll(): Observable<FxForwardCurveResult[]> {
    return super.getList(Routes.api_fxforward_curve_type_config_prefix);
  }

  public Add(model): Observable<FxForwardCurveResult> {
    return this.post(Routes.api_fxforward_curve_type_config_prefix, model);
  }

  public Update(id: number, model: FxForwardCurveResult): Observable<any> {
    return this.put(Routes.api_fxforward_curve_type_config_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_fxforward_curve_type_config_prefix + id);
  }

  public SearchByInstrumentConfig(
    instrumentConfigID
  ): Observable<FxForwardCurveResult[]> {
    return this.getAnyList(
      `${Routes.api_fxforward_curve_type_config_prefix}Search?instrumentConfigID=${instrumentConfigID}`
    );
  }
}
