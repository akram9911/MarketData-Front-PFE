import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { FxForwardCurveType } from "../models/fxforward-curve-type.model";
import Routes from "../../../common/routes";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FxforwardCurveTypeService extends ApiService<FxForwardCurveType> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<FxForwardCurveType> {
    return super.get(Routes.api_fxforward_curve_type_config_prefix + id);
  }

  public GetAll(): Observable<FxForwardCurveType[]> {
    return super.getList(Routes.api_fxforward_curve_type_config_prefix);
  }

  public Add(model): Observable<FxForwardCurveType> {
    return this.post(Routes.api_fxforward_curve_type_config_prefix, model);
  }

  public Update(id: number, model: FxForwardCurveType): Observable<any> {
    return this.put(Routes.api_fxforward_curve_type_config_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_fxforward_curve_type_config_prefix + id);
  }

  public SearchByInstrumentConfig(
    instrumentConfigID
  ): Observable<FxForwardCurveType[]> {
    return this.getAnyList(
      `${Routes.api_fxforward_curve_type_config_prefix}Search?instrumentConfigID=${instrumentConfigID}`
    );
  }
}
