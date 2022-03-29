import { DatePipe } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService } from "src/app/core/services/api.service";
import { EnvService } from "src/app/core/services/settings/env.service";
import Routes from "../../../common/routes";
import { CurveResult } from "../models/curve-result.model";

@Injectable({
  providedIn: "root",
})
export class CurveResultService extends ApiService<CurveResult> {
  constructor(
    private env: EnvService,
    protected http: HttpClient,
    protected datePipe: DatePipe
  ) {
    super(http, datePipe, env);
    super.loadApiUrlDynamically("instrumentchoice");
  }

  public GetById(id: number): Observable<CurveResult> {
    return super.get(Routes.api_curve_result_prefix + id);
  }

  public GetAll(): Observable<CurveResult[]> {
    return super.getList(Routes.api_curve_result_prefix);
  }

  public Add(model): Observable<CurveResult> {
    return this.post(Routes.api_curve_result_prefix, model);
  }

  public Update(id: number, model: CurveResult): Observable<any> {
    return this.put(Routes.api_curve_result_prefix + id, model);
  }

  public Delete(id: number): Observable<any> {
    return this.delete(Routes.api_curve_result_prefix + id);
  }

  public UpdateTenors(id: number, tenors: number[]): Observable<any> {
    return this.put(`${Routes.api_curve_result_prefix}?id=${id}` , tenors);
  }
}
