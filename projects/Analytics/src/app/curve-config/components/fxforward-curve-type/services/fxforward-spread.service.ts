import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { FxForwardSpread } from "../models/fxforward-spread.model";
import Routes from "../../../common/routes";
import { DatePipe } from "@angular/common";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";

@Injectable({
  providedIn: "root",
})
export class FxforwardSpreadService extends ApiService<FxForwardSpread> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<FxForwardSpread> {
    return super.get(Routes.api_fxforward_spread_prefix + id);
  }

  public GetAll(): Observable<FxForwardSpread[]> {
    return super.getList(Routes.api_fxforward_spread_prefix);
  }

  public Add(model): Observable<FxForwardSpread> {
    return this.post(Routes.api_fxforward_spread_prefix, model);
  }

  public Update(id: number, model: any): Observable<any> {
    return this.put(Routes.api_fxforward_spread_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_fxforward_spread_prefix + id);
  }
}
